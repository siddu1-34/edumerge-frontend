import { useEffect, useState } from "react";
import API from "../../api/api";

import PageHeader from "../../components/common/PageHeader";
import DataTable from "../../components/common/DataTable";
import FormModal from "../../components/common/FormModal";
import InputField from "../../components/common/InputField";
import SelectField from "../../components/common/SelectField";

interface Institution {
  _id: string;
  name: string;
}

interface Campus {
  _id: string;
  name: string;
  institutionId: Institution | string;
}

export default function Campus() {
  const [data, setData] = useState<Campus[]>([]);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: "",
    institutionId: "",
  });

  // 🔄 Fetch Campus
  const fetchCampus = async () => {
    setLoading(true);
    try {
      const res = await API.get("/campuses");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  // 🔄 Fetch Institutions
  const fetchInstitutions = async () => {
    try {
      const res = await API.get("/institutions");
      setInstitutions(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ➕ Create OR Update
  const saveCampus = async () => {
    if (!form.name || !form.institutionId) {
      alert("All fields are required");
      return;
    }

    try {
      if (editingId) {
        // ✏️ UPDATE
        await API.put(`/campuses/${editingId}`, form);
      } else {
        // ➕ CREATE
        await API.post("/campuses", form);
      }

      setForm({ name: "", institutionId: "" });
      setEditingId(null);
      setOpen(false);
      fetchCampus();
    } catch (err) {
      console.error(err);
    }
  };

  // ✏️ Edit handler
  const handleEdit = (row: Campus) => {
    setEditingId(row._id);
    setForm({
      name: row.name,
      institutionId:
        typeof row.institutionId === "string"
          ? row.institutionId
          : row.institutionId._id,
    });
    setOpen(true);
  };

  // ❌ Delete handler
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete?")) return;

    try {
      await API.delete(`/campuses/${id}`);
      fetchCampus();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCampus();
    fetchInstitutions();
  }, []);

  // 📊 Columns
  const columns: Column<Campus>[] = [
    {
      header: "Campus Name",
      accessor: "name",
    },
    {
      header: "Institution",
      key: "institutionId.name",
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
      {/* Header */}
      <PageHeader
        title="Campus"
        onAdd={() => {
          setForm({ name: "", institutionId: "" });
          setEditingId(null);
          setOpen(true);
        }}
      />

      {/* Table */}
      <DataTable columns={columns} data={data} loading={loading} />

      {/* Modal */}
      <FormModal
        title={editingId ? "Edit Campus" : "Add Campus"}
        show={open}
        onClose={() => setOpen(false)}
        onSubmit={saveCampus}
      >
        <InputField
          label="Campus Name"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <SelectField
          label="Institution"
          options={institutions}
          value={form.institutionId}
          onChange={(e) =>
            setForm({ ...form, institutionId: e.target.value })
          }
        />
      </FormModal>
    </div>
  );
}