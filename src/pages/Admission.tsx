import { useEffect, useState } from "react";
import API from "../api/api";

import PageHeader from "../components/common/PageHeader";
import DataTable from "../components/common/DataTable";

interface Admission {
  _id: string;
  applicantId: {
    firstName: string;
    lastName: string;
  };
  programId: {
    name: string;
  };
  quotaId: {
    quotaType: string;
  };
  status: "Allocated" | "Confirmed";
  feeStatus: "Pending" | "Paid";
  admissionNumber?: string;
}

export default function Admission() {
  const [data, setData] = useState<Admission[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchAdmissions = async () => {
    setLoading(true);
    try {
      const res = await API.get("/admissions");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchAdmissions();
  }, []);

  // 💰 Pay Fee
  const handleFee = async (id: string) => {
    console.log(id)
    try {
      await API.patch(`/admissions/fee/${id}`); // ✅ FIXED
      fetchAdmissions();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Confirm
  const handleConfirm = async (row: Admission) => {
    if (row.feeStatus !== "Paid") {
      alert("❌ Fee must be paid before confirmation");
      return;
    }

    try {
      await API.post(`/admissions/confirm/${row._id}`); // ✅ FIXED
      fetchAdmissions();
    } catch (err) {
      console.error(err);
    }
  };

  const columns: Column<Admission>[] = [
    {
      header: "Applicant",
      render: (row) =>
        `${row.applicantId?.firstName} ${row.applicantId?.lastName}`,
    },
    { header: "Program", key: "programId.name" },
    { header: "Quota", key: "quotaId.quotaType" },

    {
      header: "Status",
      render: (row) => (
        <span className={`badge ${row.status === "Confirmed" ? "bg-success" : "bg-info"}`}>
          {row.status}
        </span>
      ),
    },

    {
      header: "Fee",
      render: (row) => (
        <span className={`badge ${row.feeStatus === "Paid" ? "bg-success" : "bg-warning"}`}>
          {row.feeStatus}
        </span>
      ),
    },

    {
      header: "Admission No",
      render: (row) =>
        row.admissionNumber || <span className="text-muted">-</span>,
    },

    {
      header: "Actions",
      render: (row) => (
        <>
          <button
            className="btn btn-sm btn-warning me-2"
            disabled={row.feeStatus === "Paid"} // ✅ prevent repeat
            onClick={() => handleFee(row._id)}
          >
            Pay Fee
          </button>

          <button
            className="btn btn-sm btn-success"
            disabled={row.status === "Confirmed"} // ✅ prevent repeat
            onClick={() => handleConfirm(row)}
          >
            Confirm
          </button>
        </>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Admissions" />
      <DataTable columns={columns} data={data} loading={loading} />
    </div>
  );
}