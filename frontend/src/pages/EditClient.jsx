
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";
import api from "../services/api";

function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    status: "Active"
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const response = await api.get(`/clients/${id}`);

        setFormData({
          name: response.data.name || "",
          email: response.data.email || "",
          phone: response.data.phone || "",
          company: response.data.company || "",
          address: response.data.address || "",
          status: response.data.status || "Active"
        });
      } catch (error) {
        console.error("Error fetching client:", error);
        alert("Unable to load client details.");
        navigate("/clients");
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Client name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must contain at least 2 characters.";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!emailPattern.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    const phonePattern = /^\d{10}$/;

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required.";
    } else if (!phonePattern.test(formData.phone.trim())) {
      newErrors.phone = "Phone number must contain exactly 10 digits.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      setSaving(true);

      await api.put(`/clients/${id}`, {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim()
      });

      alert("Client updated successfully!");
      navigate("/clients");

    } catch (error) {
      console.error("Error updating client:", error);

      const message = error.response?.data?.message;

      if (message?.toLowerCase().includes("email")) {
        setErrors((previous) => ({
          ...previous,
          email: message
        }));
      } else {
        alert(message || "Unable to update client. Please try again.");
      }

    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="dashboard">Loading client details...</div>;
  }

  return (
    <div className="add-client-page">

      <div className="page-heading">
        <h1>Edit Client</h1>
        <p>Update the client information below.</p>
      </div>

      <form className="client-form" onSubmit={handleSubmit}>

        <div className="form-grid">

          <div className="form-group">
            <label>Client Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <small className="error-text">{errors.name}</small>
            )}
          </div>

          <div className="form-group">
            <label>Email Address *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <small className="error-text">{errors.email}</small>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && (
              <small className="error-text">{errors.phone}</small>
            )}
          </div>

          <div className="form-group">
            <label>Company Name</label>
            <input
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          <div className="form-group full-width">
            <label>Address</label>
            <textarea
              name="address"
              rows="4"
              value={formData.address}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Client Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

        </div>

        <div className="form-actions">

          <button
            type="button"
            className="reset-btn"
            onClick={() => navigate("/clients")}
          >
            <ArrowLeft size={17} />
            Cancel
          </button>

          <button
            type="submit"
            className="save-btn"
            disabled={saving}
          >
            <Save size={17} />
            {saving ? "Updating..." : "Update Client"}
          </button>

        </div>

      </form>
    </div>
  );
}

export default EditClient;
