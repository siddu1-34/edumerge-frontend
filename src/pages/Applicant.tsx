import { useEffect, useState } from "react";
import API from "../api/api";

import PageHeader from "../components/common/PageHeader";
import DataTable from "../components/common/DataTable";
import FormModal from "../components/common/FormModal";
import InputField from "../components/common/InputField";
import SelectField from "../components/common/SelectField";

interface Applicant {
  _id: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  category: string;
  entryType: string;
  marks: number;
  documentsStatus: string;
}

export default function Applicant() {
  const [data, setData] = useState<Applicant[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Applicant | null>(null);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    category: "GM",
    entryType: "Regular",
    marks: "",
    documentsStatus: "Pending",
  });

  // 🔄 Fetch Applicants
  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const res = await API.get("/applicants");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  // ➕ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.firstName || !form.phone) {
      alert("Name and Phone required");
      return;
    }

    const payload = {
      ...form,
      marks: Number(form.marks),
    };

    try {
      if (editing) {
        await API.put(`/applicants/${editing._id}`, payload);
      } else {
        await API.post("/applicants", payload);
      }

      resetForm();
      fetchApplicants();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ EDIT
  const handleEdit = (row: Applicant) => {
    setEditing(row);

    setForm({
      firstName: row.firstName,
      lastName: row.lastName,
      phone: row.phone,
      email: row.email,
      category: row.category,
      entryType: row.entryType,
      marks: String(row.marks),
      documentsStatus: row.documentsStatus,
    });

    setOpen(true);
  };

  // ❌ DELETE
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      await API.delete(`/applicants/${id}`);
      fetchApplicants();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔄 RESET
  const resetForm = () => {
    setForm({
      firstName: "",
      lastName: "",
      phone: "",
      email: "",
      category: "GM",
      entryType: "Regular",
      marks: "",
      documentsStatus: "Pending",
    });
    setEditing(null);
    setOpen(false);
  };

  // 📊 TABLE
  const columns: Column<Applicant>[] = [
    {
      header: "Name",
      render: (row) => `${row.firstName} ${row.lastName}`,
    },
    { header: "Phone", accessor: "phone" },
    { header: "Email", accessor: "email" },
    { header: "Category", accessor: "category" },
    { header: "Entry", accessor: "entryType" },
    { header: "Marks", accessor: "marks" },
    {
      header: "Documents",
      render: (row) => (
        <span
          className={`badge ${
            row.documentsStatus === "Verified"
              ? "bg-success"
              : row.documentsStatus === "Submitted"
              ? "bg-warning"
              : "bg-secondary"
          }`}
        >
          {row.documentsStatus}
        </span>
      ),
    },
    {
      header: "Actions",
      render: (row) => (
        <>
          <button
            className="btn btn-sm btn-warning me-2"
            onClick={() => handleEdit(row)}
          >
            Edit
          </button>
        </>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <PageHeader
        title="Applicants"
        onAdd={() => {
          setEditing(null);
          resetForm();
          setOpen(true);
        }}
      />

      {/* TABLE */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* MODAL */}
      <FormModal
        title={editing ? "Edit Applicant" : "Add Applicant"}
        show={open}
        onClose={resetForm}
        onSubmit={handleSubmit}
      >
        <InputField
          label="First Name"
          value={form.firstName}
          onChange={(e) =>
            setForm({ ...form, firstName: e.target.value })
          }
        />

        <InputField
          label="Last Name"
          value={form.lastName}
          onChange={(e) =>
            setForm({ ...form, lastName: e.target.value })
          }
        />

        <InputField
          label="Phone"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <InputField
          label="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <SelectField
          label="Category"
          options={[
            { _id: "GM", name: "GM" },
            { _id: "SC", name: "SC" },
            { _id: "ST", name: "ST" },
          ]}
          value={form.category}
          onChange={(e) =>
            setForm({ ...form, category: e.target.value })
          }
        />

        <SelectField
          label="Entry Type"
          options={[
            { _id: "Regular", name: "Regular" },
            { _id: "Lateral", name: "Lateral" },
          ]}
          value={form.entryType}
          onChange={(e) =>
            setForm({ ...form, entryType: e.target.value })
          }
        />

        <InputField
          label="Marks"
          value={form.marks}
          onChange={(e) =>
            setForm({ ...form, marks: e.target.value })
          }
        />

        <SelectField
          label="Documents Status"
          options={[
            { _id: "Pending", name: "Pending" },
            { _id: "Submitted", name: "Submitted" },
            { _id: "Verified", name: "Verified" },
          ]}
          value={form.documentsStatus}
          onChange={(e) =>
            setForm({
              ...form,
              documentsStatus: e.target.value,
            })
          }
        />
      </FormModal>
    </div>
  );
}