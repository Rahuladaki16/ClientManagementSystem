
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  UserCheck,
  Clock,
  UserX
} from "lucide-react";

import StatCard from "../components/StatCard";
import api from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch clients from MySQL through Spring Boot
  useEffect(() => {

    const fetchClients = async () => {
      try {
        const response = await api.get("/clients");
        setClients(response.data);

      } catch (err) {
        console.error("Dashboard API Error:", err);
        setError("Unable to load dashboard data.");

      } finally {
        setLoading(false);
      }
    };

    fetchClients();

  }, []);

  // Calculate client statistics
  const totalClients = clients.length;

  const activeClients = clients.filter(
    client => client.status?.toLowerCase() === "active"
  ).length;

  const pendingClients = clients.filter(
    client => client.status?.toLowerCase() === "pending"
  ).length;

  const inactiveClients = clients.filter(
    client => client.status?.toLowerCase() === "inactive"
  ).length;

  // Latest five clients (assuming auto-incrementing IDs)
  const recentClients = [...clients]
    .sort((a, b) => Number(b.id) - Number(a.id))
    .slice(0, 5);

  if (loading) {
    return <div className="dashboard">Loading dashboard...</div>;
  }

  if (error) {
    return <div className="dashboard">{error}</div>;
  }

  return (
    <div className="dashboard">

      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Welcome back! Here's your business overview.</p>
        </div>
      </div>

      {/* Client Statistics */}
      <div className="stats-grid">

        <StatCard
          title="Total Clients"
          value={totalClients}
          description="All registered clients"
          icon={<Users size={24} />}
          color="#e0eaff"
        />

        <StatCard
          title="Active Clients"
          value={activeClients}
          description="Currently active"
          icon={<UserCheck size={24} />}
          color="#dcfce7"
        />

        <StatCard
          title="Pending Clients"
          value={pendingClients}
          description="Awaiting action"
          icon={<Clock size={24} />}
          color="#fef3c7"
        />

        <StatCard
          title="Inactive Clients"
          value={inactiveClients}
          description="Currently inactive"
          icon={<UserX size={24} />}
          color="#f3e8ff"
        />

      </div>

      {/* Recent Clients Table */}
      <div className="table-container">

        <div className="table-heading">
          <h2>Recent Clients</h2>

          <button onClick={() => navigate("/clients")}>
            View All
          </button>
        </div>

        <table>

          <thead>
            <tr>
              <th>Client Name</th>
              <th>Company</th>
              <th>Email</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            {recentClients.length > 0 ? (

              recentClients.map((client) => (

                <tr key={client.id}>
                  <td>{client.name}</td>
                  <td>{client.company || "-"}</td>
                  <td>{client.email}</td>

                  <td>
                    <span className={`status ${
                      (client.status || "Active").toLowerCase()
                    }`}>
                      {client.status || "Active"}
                    </span>
                  </td>
                </tr>

              ))

            ) : (

              <tr>
                <td colSpan="4">No clients available.</td>
              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;
