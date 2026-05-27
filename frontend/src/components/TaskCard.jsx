function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div className="bg-white p-4 rounded shadow mb-3">
      <h2 className="text-xl font-bold">{task.title}</h2>

      <p>{task.description}</p>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => onToggle(task)}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          {task.completed ? "Completed" : "Pending"}
        </button>

        <button
          onClick={() => onDelete(task._id)}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;