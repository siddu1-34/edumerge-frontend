import { useEffect, useState } from "react";
import API from "../../api/api";

import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import FormModal from "../../components/common/FormModal";
import InputField from "../../components/common/InputField";

interface Institution {
  _id: string;
  name: string;
  code: string;
}

export default function Institution() {
  const [data, setData] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(false);

  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Institution | null>(null);

  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  // 🔄 Fetch
  const fetchInstitutions = async () => {
    setLoading(true);
    try {
      const res = await API.get("/institutions");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchInstitutions();
  }, []);

  // ➕ CREATE / UPDATE
  const handleSubmit = async () => {
    if (!form.name || !form.code) {
      alert("All fields required");
      return;
    }

    try {
      if (editing) {
        // UPDATE
        await API.put(`/institutions/${editing._id}`, form);
      } else {
        // CREATE
        await API.post("/institutions", form);
      }

      resetForm();
      fetchInstitutions();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ EDIT
  const handleEdit = (row: Institution) => {
    setEditing(row);
    setForm({
      name: row.name,
      code: row.code,
    });
    setOpen(true);
  };

  // ❌ DELETE
  // const handleDelete = async (id: string) => {
  //   if (!confirm("Are you sure?")) return;

  //   try {
  //     await API.delete(`/institutions/${id}`);
  //     fetchInstitutions();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  // 🔄 RESET
  const resetForm = () => {
    setForm({ name: "", code: "" });
    setEditing(null);
    setOpen(false);
  };

  // 📊 TABLE
  const columns: Column<Institution>[] = [
    {
      header: "Name",
      accessor: "name",
    },
    {
      header: "Code",
      accessor: "code",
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

          {/* <button
            className="btn btn-sm btn-danger"
            onClick={() => handleDelete(row._id)}
          >
            Delete
          </button> */}
        </>
      ),
    },
  ];

  return (
    <div>
      {/* HEADER */}
      <PageHeader
        title="Institutions"
        onAdd={() => {
          setEditing(null);
          setForm({ name: "", code: "" });
          setOpen(true);
        }}
      />

      {/* TABLE */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* MODAL */}
      <FormModal
        title={editing ? "Edit Institution" : "Add Institution"}
        show={open}
        onClose={resetForm}
        onSubmit={handleSubmit}
      >
        <InputField
          label="Institution Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <InputField
          label="Institution Code"
          value={form.code}
          onChange={(e) =>
            setForm({ ...form, code: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}