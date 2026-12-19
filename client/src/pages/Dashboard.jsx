
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import SessionCard from "../components/SessionCard";

import { apiRequest } from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [sessions, setSessions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch sessions from backend
  const fetchSessions = async () => {

    try {

      const data = await apiRequest(
        "/api/sessions",
        "GET",
        null,
        token
      );

      setSessions(data.data);

    } catch (error) {

      setError(error.message);

      if (
        error.message.toLowerCase().includes("token")
      ) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchSessions();

  }, []);

  // Today's date in local timezone
  const today = new Date();

  const todayString = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");

  // Filter today's sessions
  const todaySessions = sessions.filter((session) => {

    const date = new Date(session.studyDate);

    const sessionDate = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0")
    ].join("-");

    return sessionDate === todayString;

  });

  // Progress calculations
  const completedSessions = todaySessions.filter(
    (session) => session.status === "Completed"
  );

  const pendingSessions = todaySessions.filter(
    (session) => session.status === "Pending"
  );

  const completedMinutes = completedSessions.reduce(
    (total, session) => total + Number(session.duration),
    0
  );

  // Reminder status
  const getReminderStatus = (session) => {

    if (session.status === "Completed") {
      return "Completed";
    }

    const sessionDate = new Date(session.studyDate);

    const [hours, minutes] = session.reminderTime
      .split(":")
      .map(Number);

    sessionDate.setHours(hours, minutes, 0, 0);

    const now = new Date();

    if (sessionDate < now && 
        sessionDate.toDateString() !== now.toDateString()) {
      return "Overdue";
    }

    if (sessionDate.toDateString() === now.toDateString() &&
        sessionDate <= now) {
      return "Due Now";
    }

    return "Upcoming";
  };

  // Delete session
  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {

      await apiRequest(
        `/api/sessions/${id}`,
        "DELETE",
        null,
        token
      );

      fetchSessions();

    } catch (error) {

      setError(error.message);

    }
  };

  // Update session status
  const handleStatusChange = async (session) => {

    const newStatus =
      session.status === "Completed"
        ? "Pending"
        : "Completed";

    try {

      await apiRequest(
        `/api/sessions/${session._id}/status`,
        "PATCH",
        { status: newStatus },
        token
      );

      fetchSessions();

    } catch (error) {

      setError(error.message);

    }
  };

  // Edit session
  const handleEdit = (session) => {

    navigate(`/edit-session/${session._id}`);

  };

  return (

    <div>

      <Navbar />

      <div className="dashboard-container">

        <div className="dashboard-header">

          <div>
            <h2>My Study Dashboard</h2>
            <p>Manage your daily learning progress</p>
          </div>

          <Link to="/add-session" className="add-btn">
            + Add Session
          </Link>

        </div>

        {error && <p className="error">{error}</p>}

        {/* Progress Summary */}

        <div className="summary-grid">

          <div className="summary-card">
            <h3>{todaySessions.length}</h3>
            <p>Total Sessions</p>
          </div>

          <div className="summary-card">
            <h3>{completedSessions.length}</h3>
            <p>Completed</p>
          </div>

          <div className="summary-card">
            <h3>{pendingSessions.length}</h3>
            <p>Pending</p>
          </div>

          <div className="summary-card">
            <h3>{completedMinutes}</h3>
            <p>Completed Minutes</p>
          </div>

        </div>

        {/* Today's Sessions */}

        <h2>Today's Study Sessions</h2>

        {loading ? (

          <p>Loading sessions...</p>

        ) : todaySessions.length === 0 ? (

          <p>No study sessions planned for today.</p>

        ) : (

          <div className="session-grid">

            {todaySessions.map((session) => (

              <SessionCard
                key={session._id}
                session={session}
                reminderStatus={getReminderStatus(session)}
                onEdit={handleEdit}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />

            ))}

          </div>

        )}

      </div>

    </div>

  );
}

export default Dashboard;
