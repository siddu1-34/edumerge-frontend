import { useEffect, useState } from "react";
import API from "../../api/api";

import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import FormModal from "../../components/common/FormModal";
import InputField from "../../components/common/InputField";
import SelectField from "../../components/common/SelectField";

interface Program {
  _id: string;
  name: string;
  intake: number;
}

interface Quota {
  _id: string;
  quotaType: string;
  totalSeats: number;
  filledSeats: number;
  programId: Program | string;
}

export default function Quota() {
  const [data, setData] = useState<Quota[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);

  const [form, setForm] = useState({
    programId: "",
    quotaType: "",
    totalSeats: "",
  });

  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  // 🔄 Fetch Quotas
  const fetchQuotas = async () => {
    setLoading(true);
    try {
      const res = await API.get("/programs");
      // fetch all quotas per program (simplified)
      let all: any[] = [];

      for (const p of res.data) {
        const q = await API.get(`/quotas?programId=${p._id}`);
        all = [...all, ...q.data];
      }

      setData(all);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // 🔄 Fetch Programs
  const fetchPrograms = async () => {
    const res = await API.get("/programs");
    setPrograms(res.data);
  };

  useEffect(() => {
    fetchPrograms();
    fetchQuotas();
  }, []);

  // 📊 Get total allocated seats
  const getTotalAllocated = () => {
    return data
      .filter((q) => q.programId === form.programId || q.programId?._id === form.programId)
      .reduce((sum, q) => sum + q.totalSeats, 0);
  };

  // ➕ CREATE QUOTA (VALIDATION HERE 🔥)
  const handleSubmit = async () => {
    if (!form.programId || !form.quotaType || !form.totalSeats) {
      alert("All fields required");
      return;
    }

    const program = programs.find((p) => p._id === form.programId);
    if (!program) return;

    const currentTotal = getTotalAllocated();
    const newTotal = currentTotal + Number(form.totalSeats);

    // 🚨 MAIN VALIDATION
    if (newTotal > program.intake) {
      alert(
        `Quota exceeds intake! Max allowed: ${
          program.intake - currentTotal
        }`
      );
      return;
    }

    try {
      await API.post("/quotas", {
        ...form,
        totalSeats: Number(form.totalSeats),
      });

      setForm({ programId: "", quotaType: "", totalSeats: "" });
      setOpen(false);
      fetchQuotas();
    } catch (err) {
      console.error(err);
    }
  };

  // 📊 TABLE
  const columns: Column<Quota>[] = [
    { header: "Program", key: "programId.name" },
    { header: "Quota", accessor: "quotaType" },
    { header: "Total Seats", accessor: "totalSeats" },
    { header: "Filled", accessor: "filledSeats" },
    {
      header: "Remaining",
      render: (row) => row.totalSeats - row.filledSeats,
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <PageHeader title="Quota Management" onAdd={() => setOpen(true)} />

      {/* TABLE */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* MODAL */}
      <FormModal
        title="Add Quota"
        show={open}
        onClose={() => setOpen(false)}
        onSubmit={handleSubmit}
      >
        <SelectField
          label="Program"
          options={programs}
          value={form.programId}
          onChange={(e) => {
            const id = e.target.value;
            setForm({ ...form, programId: id });

            const prog = programs.find((p) => p._id === id);
            setSelectedProgram(prog || null);
          }}
        />

        {/* 👇 Show intake info */}
        {selectedProgram && (
          <p className="text-info">
            Intake: {selectedProgram.intake} | Allocated:{" "}
            {getTotalAllocated()}
          </p>
        )}

        <SelectField
          label="Quota Type"
          options={[
            { _id: "KCET", name: "KCET" },
            { _id: "COMEDK", name: "COMEDK" },
            { _id: "Management", name: "Management" },
          ]}
          value={form.quotaType}
          onChange={(e) =>
            setForm({ ...form, quotaType: e.target.value })
          }
        />

        <InputField
          label="Total Seats"
          value={form.totalSeats}
          onChange={(e) =>
            setForm({ ...form, totalSeats: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}