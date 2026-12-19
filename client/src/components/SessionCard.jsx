
function SessionCard({
  session,
  onEdit,
  onDelete,
  onStatusChange,
  reminderStatus
}) {

  return (
    <div className="session-card">

      <h3>{session.subject}</h3>

      <p>
        <strong>Topic:</strong> {session.topic}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {new Date(session.studyDate).toLocaleDateString()}
      </p>

      <p>
        <strong>Duration:</strong> {session.duration} minutes
      </p>

      <p>
        <strong>Reminder:</strong> {session.reminderTime}
      </p>

      <p>
        <strong>Status:</strong> {session.status}
      </p>

      <span className={`status ${reminderStatus.toLowerCase().replace(" ", "-")}`}>
        {reminderStatus}
      </span>

      <div className="card-actions">

        <button onClick={() => onEdit(session)}>
          Edit
        </button>

        <button
          onClick={() => onStatusChange(session)}
        >
          {session.status === "Completed"
            ? "Mark Pending"
            : "Mark Completed"}
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(session._id)}
        >
          Delete
        </button>

      </div>

    </div>
  );
}

export default SessionCard;
