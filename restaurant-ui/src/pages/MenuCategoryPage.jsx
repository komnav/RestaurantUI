import React, { useState } from "react";
import { useMenuCategories } from "../hooks/useMenuCategories";

export default function MenuCategoryPage() {
  const { categories, loading, error, addCategory, deleteCategory, updateCategory } = useMenuCategories();
  const [newName, setNewName] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      <h2 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "10px" }}>🍔 Menu Categories</h2>

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="New category name"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ padding: "8px", flex: 1, borderRadius: "4px", border: "1px solid #ccc" }}
        />
        <button
          onClick={() => {
            if (newName.trim()) {
              addCategory(newName);
              setNewName("");
            }
          }}
          style={{ backgroundColor: "#007bff", color: "#fff", padding: "8px 12px", borderRadius: "4px", border: "none" }}
        >
          Add
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {categories.map((cat) => (
          <li key={cat.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px", borderBottom: "1px solid #ddd" }}>
            {editId === cat.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  style={{ padding: "6px", flex: 1, marginRight: "5px", borderRadius: "4px", border: "1px solid #ccc" }}
                />
                <button
                  onClick={() => {
                    updateCategory(cat.id, { name: editName });
                    setEditId(null);
                  }}
                  style={{ backgroundColor: "#28a745", color: "#fff", padding: "6px 10px", borderRadius: "4px", border: "none", marginRight: "5px" }}
                >
                  Save
                </button>
              </>
            ) : (
              <>
                <span>{cat.name}</span>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    onClick={() => { setEditId(cat.id); setEditName(cat.name); }}
                    style={{ backgroundColor: "#ffc107", color: "#fff", padding: "6px 10px", borderRadius: "4px", border: "none" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => deleteCategory(cat.id)}
                    style={{ backgroundColor: "#dc3545", color: "#fff", padding: "6px 10px", borderRadius: "4px", border: "none" }}
                  >
                    Delete
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
