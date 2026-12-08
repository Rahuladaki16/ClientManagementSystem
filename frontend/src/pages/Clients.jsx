
import { useEffect, useState } from "react";
import { Search, Users, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Clients() {
    const navigate = useNavigate();

    const [clients, setClients] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const clientsPerPage = 10;

    const fetchClients = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/clients");
            setClients(response.data);

        } catch (err) {
            console.error("Error fetching clients:", err);
            setError("Unable to load clients. Please check the backend.");

        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this client?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/clients/${id}`);

            alert("Client deleted successfully!");

            await fetchClients();

        } catch (error) {
            console.error("Error deleting client:", error);
            alert("Unable to delete client. Please try again.");
        }
    };

    useEffect(() => {
        fetchClients();
    }, []);

    // Search across all clients
    const filteredClients = clients.filter((client) =>
        [client.name, client.email, client.company, client.phone]
            .some((value) =>
                (value || "").toLowerCase().includes(search.toLowerCase())
            )
    );

    // Pagination calculations
    const totalPages = Math.ceil(
        filteredClients.length / clientsPerPage
    );

    const startIndex = (currentPage - 1) * clientsPerPage;

    const currentClients = filteredClients.slice(
        startIndex,
        startIndex + clientsPerPage
    );

    const handleSearch = (value) => {
        setSearch(value);
        setCurrentPage(1);
    };

    const handlePageChange = (page) => {
        setCurrentPage(page);
    };

    return (
        <div className="dashboard">

            <div className="page-heading">
                <h1>Clients</h1>
                <p>Manage and view all your registered clients.</p>
            </div>

            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon blue">
                        <Users size={24} />
                    </div>
                    <div>
                        <h3>{clients.length}</h3>
                        <p>Total Clients</p>
                    </div>
                </div>
            </div>

            <div className="table-section">

                <div className="table-header">
                    <h2>All Clients</h2>

                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Search clients..."
                            value={search}
                            onChange={(e) => handleSearch(e.target.value)}
                        />
                    </div>
                </div>

                {loading ? (
                    <p>Loading clients...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Client Name</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Company</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {currentClients.length > 0 ? (
                                        currentClients.map((client) => (
                                            <tr key={client.id}>
                                                <td>{client.id}</td>
                                                <td>{client.name}</td>
                                                <td>{client.email}</td>
                                                <td>{client.phone}</td>
                                                <td>{client.company || "-"}</td>

                                                <td>
                                                    <span className={`status-badge ${
                                                        (client.status || "Active").toLowerCase()
                                                    }`}>
                                                        {client.status || "Active"}
                                                    </span>
                                                </td>

                                                <td>
                                                    <button
                                                        type="button"
                                                        title="Edit client"
                                                        onClick={() =>
                                                            navigate(`/edit-client/${client.id}`)
                                                        }
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        type="button"
                                                        title="Delete client"
                                                        onClick={() =>
                                                            handleDelete(client.id)
                                                        }
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="7">
                                                No clients found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        {filteredClients.length > 0 && (
                            <div className="pagination">

                                <p>
                                    Showing {startIndex + 1} to {
                                        Math.min(
                                            startIndex + clientsPerPage,
                                            filteredClients.length
                                        )
                                    } of {filteredClients.length} clients
                                </p>

                                <div className="pagination-buttons">

                                    <button
                                        type="button"
                                        disabled={currentPage === 1}
                                        onClick={() =>
                                            handlePageChange(currentPage - 1)
                                        }
                                    >
                                        Previous
                                    </button>

                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map((page) => (
                                        <button
                                            type="button"
                                            key={page}
                                            className={
                                                currentPage === page
                                                    ? "active-page"
                                                    : ""
                                            }
                                            onClick={() =>
                                                handlePageChange(page)
                                            }
                                        >
                                            {page}
                                        </button>
                                    ))}

                                    <button
                                        type="button"
                                        disabled={currentPage === totalPages}
                                        onClick={() =>
                                            handlePageChange(currentPage + 1)
                                        }
                                    >
                                        Next
                                    </button>

                                </div>
                            </div>
                        )}
                    </>
                )}

            </div>
        </div>
    );
}

export default Clients;
