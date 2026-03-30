import { useEffect, useState } from "react";
import API from "../api/api";

interface DashboardData {
  totalAdmissions: number;
  quotaStats: {
    _id: string;
    quotaType: string;
    totalSeats: number;
    filledSeats: number;
  }[];
  pendingDocs: number;
  feePending: number;
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);

  // 🔄 Fetch Dashboard
  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const res = await API.get("/dashboard");
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h3 className="mb-4">Dashboard</h3>

      {/* 🔷 TOP CARDS */}
      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Total Admissions</h6>
            <h3>{data?.totalAdmissions || 0}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Pending Documents</h6>
            <h3>{data?.pendingDocs || 0}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Fee Pending</h6>
            <h3>{data?.feePending || 0}</h3>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow-sm p-3">
            <h6>Total Quotas</h6>
            <h3>{data?.quotaStats?.length || 0}</h3>
          </div>
        </div>

      </div>

      {/* 🔶 QUOTA TABLE */}
      <div className="card shadow-sm p-3">
        <h5 className="mb-3">Quota Status</h5>

        <div className="table-responsive">
          <table className="table table-bordered">

            <thead className="table-dark">
              <tr>
                <th>Quota</th>
                <th>Total Seats</th>
                <th>Filled</th>
                <th>Remaining</th>
                <th>Progress</th>
              </tr>
            </thead>

            <tbody>
              {data?.quotaStats?.map((q) => {
                const remaining = q.totalSeats - q.filledSeats;
                const percent =
                  (q.filledSeats / q.totalSeats) * 100;

                return (
                  <tr key={q._id}>
                    <td>{q.quotaType}</td>
                    <td>{q.totalSeats}</td>
                    <td>{q.filledSeats}</td>
                    <td>{remaining}</td>

                    <td style={{ width: 200 }}>
                      <div className="progress">
                        <div
                          className="progress-bar bg-success"
                          style={{ width: `${percent}%` }}
                        >
                          {Math.round(percent)}%
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      </div>
    </div>
  );
}