import { useState } from "react";

type Props = {
  onAdd: (task: string) => void;
};

export default function TodoInput({ onAdd }: Props) {
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (!task.trim()) return;
    onAdd(task);
    setTask("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Add a task..."
        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none"
      />

      <button
        onClick={handleAdd}
        disabled={!task.trim()}
        className={`px-4 py-2 rounded-lg text-white ${
          task.trim()
            ? "bg-blue-500 hover:bg-blue-600"
            : "bg-blue-300 cursor-not-allowed"
        }`}
      >
        Add
      </button>
    </div>
  );
}