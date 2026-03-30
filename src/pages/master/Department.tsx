import { useEffect, useState } from "react";
import API from "../../api/api";

import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import FormModal from "../../components/common/FormModal";
import InputField from "../../components/common/InputField";
import SelectField from "../../components/common/SelectField";

interface Campus {
  _id: string;
  name: string;
}

interface Department {
  _id: string;
  name: string;
  campusId: Campus | string;
}

export default function Department() {
  const [data, setData] = useState<Department[]>([]);
  const [campuses, setCampuses] = useState<Campus[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);

  const [form, setForm] = useState({
    name: "",
    campusId: "",
  });

  // 🔄 Fetch Departments
  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const res = await API.get("/departments");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // 🔄 Fetch Campuses (Dropdown)
  const fetchCampuses = async () => {
    try {
      const res = await API.get("/campuses");
      setCampuses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDepartments();
    fetchCampuses();
  }, []);

  // ➕ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.campusId) {
      alert("All fields required");
      return;
    }

    try {
      if (editing) {
        await API.put(`/departments/${editing._id}`, form);
      } else {
        await API.post("/departments", form);
      }

      resetForm();
      fetchDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ EDIT
  const handleEdit = (row: Department) => {
    setEditing(row);

    setForm({
      name: row.name,
      campusId:
        typeof row.campusId === "object"
          ? row.campusId._id
          : row.campusId,
    });

    setOpen(true);
  };

  // ❌ DELETE
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      await API.delete(`/departments/${id}`);
      fetchDepartments();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔄 RESET
  const resetForm = () => {
    setForm({ name: "", campusId: "" });
    setEditing(null);
    setOpen(false);
  };

  // 📊 TABLE
  const columns: Column<Department>[] = [
    {
      header: "Department",
      accessor: "name",
    },
    {
      header: "Campus",
      key: "campusId.name", // 👈 nested support from DataTable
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
        title="Departments"
        onAdd={() => {
          setEditing(null);
          setForm({ name: "", campusId: "" });
          setOpen(true);
        }}
      />

      {/* TABLE */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* MODAL */}
      <FormModal
        title={editing ? "Edit Department" : "Add Department"}
        show={open}
        onClose={resetForm}
        onSubmit={handleSubmit}
      >
        <InputField
          label="Department Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <SelectField
          label="Select Campus"
          options={campuses}
          value={form.campusId}
          onChange={(e) =>
            setForm({ ...form, campusId: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}