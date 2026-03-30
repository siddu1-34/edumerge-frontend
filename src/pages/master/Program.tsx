import { useEffect, useState } from "react";
import API from "../../api/api";

import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import FormModal from "../../components/common/FormModal";
import InputField from "../../components/common/InputField";
import SelectField from "../../components/common/SelectField";

interface Department {
  _id: string;
  name: string;
}

interface Program {
  _id: string;
  name: string;
  code: string;
  intake: number;
  academicYear: string;
  courseType: string;
  entryType: string;
  admissionMode: string;
  departmentId: Department | string;
}

export default function Program() {
  const [data, setData] = useState<Program[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Program | null>(null);

  const [form, setForm] = useState({
    name: "",
    code: "",
    intake: "",
    academicYear: "",
    courseType: "UG",
    entryType: "Regular",
    admissionMode: "Government",
    departmentId: "",
  });

  // 🔄 Fetch Programs
  const fetchPrograms = async () => {
    setLoading(true);
    try {
      const res = await API.get("/programs");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // 🔄 Fetch Departments
  const fetchDepartments = async () => {
    try {
      const res = await API.get("/departments");
      setDepartments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPrograms();
    fetchDepartments();
  }, []);

  // ➕ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.code || !form.departmentId) {
      alert("Required fields missing");
      return;
    }

    const payload = {
      ...form,
      intake: Number(form.intake),
    };

    try {
      if (editing) {
        await API.put(`/programs/${editing._id}`, payload);
      } else {
        await API.post("/programs", payload);
      }

      resetForm();
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ EDIT
  const handleEdit = (row: Program) => {
    setEditing(row);

    setForm({
      name: row.name,
      code: row.code,
      intake: String(row.intake),
      academicYear: row.academicYear,
      courseType: row.courseType,
      entryType: row.entryType,
      admissionMode: row.admissionMode,
      departmentId:
        typeof row.departmentId === "object"
          ? row.departmentId._id
          : row.departmentId,
    });

    setOpen(true);
  };

  // ❌ DELETE
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      await API.delete(`/programs/${id}`);
      fetchPrograms();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔄 RESET
  const resetForm = () => {
    setForm({
      name: "",
      code: "",
      intake: "",
      academicYear: "",
      courseType: "UG",
      entryType: "Regular",
      admissionMode: "Government",
      departmentId: "",
    });
    setEditing(null);
    setOpen(false);
  };

  // 📊 TABLE
  const columns: Column<Program>[] = [
    { header: "Program", accessor: "name" },
    { header: "Code", accessor: "code" },
    { header: "Department", key: "departmentId.name" },
    { header: "Intake", accessor: "intake" },
    { header: "Year", accessor: "academicYear" },
    { header: "Course", accessor: "courseType" },
    { header: "Entry", accessor: "entryType" },
    { header: "Mode", accessor: "admissionMode" },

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

          <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(row._id)}
          >
            Delete
          </button>
        </>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <PageHeader
        title="Programs"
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
        title={editing ? "Edit Program" : "Add Program"}
        show={open}
        onClose={resetForm}
        onSubmit={handleSubmit}
      >
        <InputField
          label="Program Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <InputField
          label="Code"
          value={form.code}
          onChange={(e) => setForm({ ...form, code: e.target.value })}
        />

        <InputField
          label="Intake"
          value={form.intake}
          onChange={(e) => setForm({ ...form, intake: e.target.value })}
        />

        <InputField
          label="Academic Year"
          value={form.academicYear}
          onChange={(e) =>
            setForm({ ...form, academicYear: e.target.value })
          }
        />

        <SelectField
          label="Department"
          options={departments}
          value={form.departmentId}
          onChange={(e) =>
            setForm({ ...form, departmentId: e.target.value })
          }
        />

        <SelectField
          label="Course Type"
          options={[
            { _id: "UG", name: "UG" },
            { _id: "PG", name: "PG" },
          ]}
          value={form.courseType}
          onChange={(e) =>
            setForm({ ...form, courseType: e.target.value })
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

        <SelectField
          label="Admission Mode"
          options={[
            { _id: "Government", name: "Government" },
            { _id: "Management", name: "Management" },
          ]}
          value={form.admissionMode}
          onChange={(e) =>
            setForm({ ...form, admissionMode: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}