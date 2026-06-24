import React, { useState } from "react";

function TaskItem({
  task,
  deleteTask,
  toggleComplete,
  editTask,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedText, setUpdatedText] = useState(task.text);

  const handleSave = () => {
    if (updatedText.trim() === "") return;

    editTask(task.id, updatedText);
    setIsEditing(false);
  };

  return (
    <div
      className={`task-item ${
        task.completed ? "completed" : ""
      }`}
    >
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={updatedText}
            onChange={(e) =>
              setUpdatedText(e.target.value)
            }
            className="edit-input"
          />

          <button
            className="save-btn"
            onClick={handleSave}
          >
            Save
          </button>
        </>
      ) : (
        <>
          <span className="task-text">
            {task.text}
          </span>

          <button
            className="edit-btn"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        </>
      )}

      <button
        className="delete-btn"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default TaskItem;