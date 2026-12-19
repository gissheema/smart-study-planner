
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../services/api";

function SessionForm() {

  const navigate = useNavigate();
  const { id } = useParams();

  const token = localStorage.getItem("token");

  const [formData, setFormData] = useState({
    subject: "",
    topic: "",
    studyDate: "",
    duration: "",
    reminderTime: ""
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();
    setError("");

    if (Number(formData.duration) <= 0) {
      setError("Duration must be greater than zero");
      return;
    }

    try {

      setLoading(true);

      const endpoint = id
        ? `/api/sessions/${id}`
        : "/api/sessions";

      const method = id ? "PUT" : "POST";

      await apiRequest(
        endpoint,
        method,
        {
          ...formData,
          duration: Number(formData.duration)
        },
        token
      );

      navigate("/dashboard");

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="form-container">

      <form onSubmit={handleSubmit} className="session-form">

        <h2>{id ? "Edit Session" : "Add Study Session"}</h2>

        {error && <p className="error">{error}</p>}

        <label>Subject</label>

        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          placeholder="Enter Subject"
          required
        />

        <label>Topic</label>

        <input
          type="text"
          name="topic"
          value={formData.topic}
          onChange={handleChange}
          placeholder="Enter Topic"
          required
        />

        <label>Study Date</label>

        <input
          type="date"
          name="studyDate"
          value={formData.studyDate}
          onChange={handleChange}
          required
        />

        <label>Duration (Minutes)</label>

        <input
          type="number"
          name="duration"
          min="1"
          value={formData.duration}
          onChange={handleChange}
          placeholder="60"
          required
        />

        <label>Reminder Time</label>

        <input
          type="time"
          name="reminderTime"
          value={formData.reminderTime}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : id
              ? "Update Session"
              : "Create Session"}
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={() => navigate("/dashboard")}
        >
          Cancel
        </button>

      </form>
    </div>
  );
}

export default SessionForm;
