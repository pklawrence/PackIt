import { useState } from "react";

export default function InteractiveChecklist() {
  const [items, setItems] = useState([
    { id: 1, text: "Laptop", checked: false },
    { id: 2, text: "Charger", checked: false },
    { id: 3, text: "Schedule client meeting", checked: false },
    { id: 4, text: "Update documentation", checked: false },
    { id: 5, text: "Test new features", checked: false },
  ]);

  const [newItem, setNewItem] = useState("");

  const toggleItem = (id) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const addItem = () => {
    if (newItem.trim()) {
      const newId = Math.max(...items.map((item) => item.id), 0) + 1;
      setItems([...items, { id: newId, text: newItem.trim(), checked: false }]);
      setNewItem("");
    }
  };

  const removeItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const completedCount = items.filter((item) => item.checked).length;

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
        Packing list
      </h2>

      <div className="mb-4 text-sm text-gray-600 text-center">
        {completedCount} of {items.length} completed
      </div>

      {/* Add new item */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add new item..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          onKeyPress={(e) => e.key === "Enter" && addItem()}
        />
        <button
          onClick={addItem}
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Add
        </button>
      </div>

      {/* Checklist items */}
      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <input
              type="checkbox"
              checked={item.checked}
              onChange={() => toggleItem(item.id)}
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span
              className={`flex-1 ${
                item.checked ? "line-through text-gray-500" : "text-gray-800"
              } transition-all`}
            >
              {item.text}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              className="text-red-500 hover:text-red-700 text-sm px-2 py-1 rounded hover:bg-red-50"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <div className="text-center text-gray-500 py-8">
          No items yet. Add one above!
        </div>
      )}
    </div>
  );
}
