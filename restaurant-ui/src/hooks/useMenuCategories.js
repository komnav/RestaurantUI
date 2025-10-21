import { useEffect, useState } from "react";
import { menuCategoryApi } from "../api/menuCategoryApi";

export function useMenuCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  async function loadCategories() {
  try {
    setLoading(true);
    console.log("Token:", localStorage.getItem("token"));
    const data = await menuCategoryApi.getAll();
    setCategories(data);
  } catch (err) {
    setError(err.response?.data?.title || err.message);
  } finally {
    setLoading(false);
  }
}

  async function addCategory(name) {
    try {
      const newCat = await menuCategoryApi.create(name);
      setCategories((prev) => [...prev, newCat]);
    } catch (err) {
      setError(err.response?.data?.title || err.message);
    }
  }

  async function updateCategory(id, data) {
    try {
      await menuCategoryApi.update(id, data);
      await loadCategories(); // обновляем список
    } catch (err) {
      setError(err.response?.data?.title || err.message);
    }
  }

  async function deleteCategory(id) {
    try {
      await menuCategoryApi.delete(id);
      setCategories((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err.response?.data?.title || err.message);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  return { categories, loading, error, addCategory, updateCategory, deleteCategory };
}
