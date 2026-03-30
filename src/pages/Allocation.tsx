import { useEffect, useState } from "react";
import API from "../api/api";

import PageHeader from "../components/common/PageHeader";
import SelectField from "../components/common/SelectField";
import InputField from "../components/common/InputField";

interface Applicant {
  _id: string;
  firstName: string;
}

interface Program {
  _id: string;
  name: string;
}

interface Quota {
  _id: string;
  quotaType: string;
  totalSeats: number;
  filledSeats: number;
}

export default function Allocation() {
  const [applicants, setApplicants] = useState<Applicant[]>([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [quotas, setQuotas] = useState<Quota[]>([]);

  const [form, setForm] = useState({
    applicantId: "",
    programId: "",
    quotaId: "",
    allotmentNumber: "",
  });

  const [selectedQuota, setSelectedQuota] = useState<Quota | null>(null);

  // 🔄 Fetch Applicants & Programs
  useEffect(() => {
    API.get("/applicants").then((res) => setApplicants(res.data));
    API.get("/programs").then((res) => setPrograms(res.data));
  }, []);

  // 🔄 Load Quotas
  const loadQuotas = async (programId: string) => {
    const res = await API.get(`/quotas?programId=${programId}`);
    setQuotas(res.data);
  };

  // 🚀 Allocate Seat
  const handleAllocate = async () => {
    if (!form.applicantId || !form.programId || !form.quotaId) {
      alert("Please fill all required fields");
      return;
    }

    if (
      selectedQuota &&
      selectedQuota.filledSeats >= selectedQuota.totalSeats
    ) {
      alert("❌ Quota Full");
      return;
    }

    try {
      await API.post("/admissions/allocate", form);

      // ✅ instant update
      setQuotas((prev) =>
        prev.map((q) =>
          q._id === form.quotaId
            ? { ...q, filledSeats: q.filledSeats + 1 }
            : q
        )
      );

      setSelectedQuota((prev) =>
        prev ? { ...prev, filledSeats: prev.filledSeats + 1 } : null
      );

      alert("✅ Seat Allocated");

      await loadQuotas(form.programId);

      setForm({
        applicantId: "",
        programId: "",
        quotaId: "",
        allotmentNumber: "",
      });

      setSelectedQuota(null);

    } catch (err: any) {
      alert(err?.response?.data?.message || "Error");
    }
  };

  return (
    <div>
      <PageHeader title="Seat Allocation" />

      <div className="card p-4 shadow-sm" style={{ maxWidth: 500 }}>

        {/* Applicant */}
        <SelectField
          label="Applicant"
          options={applicants}
          value={form.applicantId}
          labelKey="firstName"   // 🔥 FIX
          valueKey="_id"
          onChange={(e) =>
            setForm({ ...form, applicantId: e.target.value })
          }
        />

        {/* Program */}
        <SelectField
          label="Program"
          options={programs}
          value={form.programId}
          labelKey="name"        // 🔥 FIX
          valueKey="_id"
          onChange={(e) => {
            const id = e.target.value;
            setForm({ ...form, programId: id, quotaId: "" });
            loadQuotas(id);
          }}
        />

        {/* Quota */}
        <SelectField
          label="Quota"
          options={quotas.filter(q => q.filledSeats < q.totalSeats)}
          value={form.quotaId}
          labelKey="quotaType"   // 🔥 FIX
          valueKey="_id"
          onChange={(e) => {
            const id = e.target.value;
            setForm({ ...form, quotaId: id });

            const q = quotas.find((q) => q._id === id);
            setSelectedQuota(q || null);
          }}
        />

        {/* Seat Info */}
        {selectedQuota && (
          <div className="alert alert-info">
            Total: {selectedQuota.totalSeats} <br />
            Filled: {selectedQuota.filledSeats} <br />
            Remaining: {selectedQuota.totalSeats - selectedQuota.filledSeats}
          </div>
        )}

        {/* Allotment */}
        <InputField
          label="Allotment Number"
          value={form.allotmentNumber}
          onChange={(e) =>
            setForm({ ...form, allotmentNumber: e.target.value })
          }
        />

        {/* Button */}
        <button className="btn btn-primary mt-3" onClick={handleAllocate}>
          Allocate Seat
        </button>

      </div>
    </div>
  );
}