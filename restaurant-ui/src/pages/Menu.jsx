import React, { useEffect, useState } from "react";
import api from "../services/api";

function MenuItems() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [categories, setCategories] = useState([]);

  const fetchData = async () => {
    const [itemsRes, categoriesRes] = await Promise.all([
      api.get("/MenuItem"),
      api.get("/MenuCategory")
    ]);
    setItems(itemsRes.data);
    setCategories(categoriesRes.data);
  };

  const createItem = async () => {
    if (!name || !price || !categoryId) return alert("Fill all fields");
    await api.post("/MenuItem", { name, price: parseFloat(price), categoryId: parseInt(categoryId) });
    setName(""); setPrice(""); setCategoryId("");
    fetchData();
  };

  const deleteItem = async (id) => {
    await api.delete(`/MenuItem/${id}`);
    fetchData();
  };

  useEffect(() => { fetchData(); }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Menu Items</h2>
      <div style={{ marginBottom: "10px" }}>
        <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} style={{ marginRight: "5px" }} />
        <input placeholder="Price" value={price} onChange={e=>setPrice(e.target.value)} style={{ marginRight: "5px" }} />
        <select value={categoryId} onChange={e=>setCategoryId(e.target.value)} style={{ marginRight: "5px" }}>
          <option value="">Select Category</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <button onClick={createItem}>Add Item</button>
      </div>
      <table border="1" cellPadding="5" style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Category</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(i => (
            <tr key={i.id}>
              <td>{i.id}</td>
              <td>{i.name}</td>
              <td>{i.price}</td>
              <td>{i.categoryId}</td>
              <td>
                <button onClick={()=>deleteItem(i.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default MenuItems;
