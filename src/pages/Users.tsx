import { useEffect, useState } from "react";
import API from "../api/api";

import PageHeader from "../components/common/PageHeader";
import DataTable from "../components/common/DataTable";
import FormModal from "../components/common/FormModal";
import InputField from "../components/common/InputField";
import SelectField from "../components/common/SelectField";

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

export default function Users() {
  const [data, setData] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<User | null>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "Admin",
  });

  // 🔄 Fetch Users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await API.get("/users");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ➕ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.email) {
      alert("Required fields missing");
      return;
    }

    try {
      if (editing) {
        await API.put(`/users/${editing._id}`, form);
      } else {
        await API.post("/users", form);
      }

      resetForm();
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ EDIT
  const handleEdit = (row: User) => {
    setEditing(row);

    setForm({
      name: row.name,
      email: row.email,
      password: "",
      role: row.role,
    });

    setOpen(true);
  };

  // ❌ DELETE
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure?")) return;

    try {
      await API.delete(`/users/${id}`);
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔁 Toggle Active
  const toggleActive = async (row: User) => {
    try {
      await API.put(`/users/${row._id}`, {
        ...row,
        isActive: !row.isActive,
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  // 🔄 RESET
  const resetForm = () => {
    setForm({
      name: "",
      email: "",
      password: "",
      role: "Admin",
    });
    setEditing(null);
    setOpen(false);
  };

  // 📊 TABLE
  const columns: Column<User>[] = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    {
      header: "Role",
      render: (row) => (
        <span className="badge bg-info">{row.role}</span>
      ),
    },
    {
      header: "Status",
      render: (row) => (
        <span
          className={`badge ${
            row.isActive ? "bg-success" : "bg-secondary"
          }`}
        >
          {row.isActive ? "Active" : "Inactive"}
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

          <button
            className="btn btn-sm btn-danger me-2"
            onClick={() => handleDelete(row._id)}
          >
            Delete
          </button>

          <button
            className="btn btn-sm btn-dark"
            onClick={() => toggleActive(row)}
          >
            Toggle
          </button>
        </>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <PageHeader
        title="Users"
        onAdd={() => {
          resetForm();
          setOpen(true);
        }}
      />

      {/* TABLE */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* MODAL */}
      <FormModal
        title={editing ? "Edit User" : "Add User"}
        show={open}
        onClose={resetForm}
        onSubmit={handleSubmit}
      >
        <InputField
          label="Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <InputField
          label="Email"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {!editing && (
          <InputField
            label="Password"
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />
        )}

        <SelectField
          label="Role"
          options={[
            { _id: "Admin", name: "Admin" },
            { _id: "AdmissionOfficer", name: "Admission Officer" },
            { _id: "Management", name: "Management" },
          ]}
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}