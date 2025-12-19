'use client'

import { useState, FormEvent, useEffect } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X } from "lucide-react";
import ConfirmModal from "@/app/utlis/ConfirmModal";

interface AssetCategory {
  id: number;
  name: string;
}

export default function CreateAssetCategoryMobile() {
  const [name, setName] = useState<string>("");
  const [categories, setCategories] = useState<AssetCategory[]>([]);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [categoriesLoading, setCategoriesLoading] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;
  const [refreshFlag, setRefreshFlag] = useState(false);

  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState<string>("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      setCategoriesLoading(true);
      setCategoriesError(null);
      try {
        const response = await fetch(`${BASE_URL}/api/asset_categories`, {
          method: "GET",
          headers: { "Content-Type": "application/json" },
          credentials: 'include'
        });

        if (!response.ok) {
          const data: { error?: string } = await response.json();
          throw new Error(data.error || "Failed to fetch categories");
        }

        const data = await response.json();

        if (data.success) {
          setCategories(data.categories);
        }

      } catch (err) {
        setCategoriesError(err instanceof Error ? err.message : "Unexpected error");
      } finally {
        setCategoriesLoading(false);
      }
    };

    fetchCategories();
  }, [BASE_URL, refreshFlag]);

  // Add category
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Category name is required");
      return;
    }

    setLoading(true);
    setError(null);
    const normalizedName = name.trim().toLowerCase();

    try {
      const response = await fetch(`${BASE_URL}/api/asset_categories`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalizedName }),
        credentials: 'include'
      });

      if (!response.ok) {
        const data: { error?: string } = await response.json();
        throw new Error(data.error || "Failed to create category");
      }

      const data = await response.json();
      const category: AssetCategory = data.category;
      toast.success(`${category.name} category saved successfully`);

      setName("");
      setCategories(prev => [...prev, category]);
      setRefreshFlag(prev => !prev);

    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  };

  // Delete category
  const handleDelete = async (id: number) => {
    if (!id) return;
    setIsDeleting(true);
    try {
      const response = await fetch(`${BASE_URL}/api/asset_categories/${id}`, {
        method: "DELETE",
        credentials: 'include'
      });

      if (!response.ok) {
        const data: { error?: string } = await response.json();
        throw new Error(data.error || "Failed to delete category");
      }

      toast.success("Category deleted successfully");
      setCategories(prev => prev.filter(cat => cat.id !== id));
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setIsDeleting(false);
      setIsModalOpen(false);
      setDeleteId(null);
    }
  };

  // Edit category
  const handleEdit = (cat: AssetCategory) => {
    setEditId(cat.id);
    setEditName(cat.name);
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditName("");
  };

  const handleSaveEdit = async (id: number) => {
    if (!editName.trim()) {
      toast.error("Category name cannot be empty");
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/api/asset_categories/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: editName.trim() }),
        credentials: 'include'
      });

      if (!response.ok) {
        const data: { error?: string } = await response.json();
        throw new Error(data.error || "Failed to update category");
      }

      const data = await response.json();
      toast.success("Category updated successfully");
      setCategories(prev => prev.map(cat => cat.id === id ? data.category : cat));
      handleCancelEdit();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unexpected error");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 mt-20">
      {/* Create Category Form */}
      <div className="card w-full bg-base-100 shadow-md border border-base-200 mb-4">
        <div className="card-body">
          <h2 className="card-title text-xl font-bold mb-4">Create New Asset Category</h2>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Mechanical Equipment"
              className={`input input-bordered w-full ${error ? "input-error" : ""}`}
            />
            {error && <p className="text-error text-sm">⚠️ {error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary w-full"
            >
              {loading ? "Saving..." : "Save Category"}
            </button>
          </form>
        </div>
      </div>

      {/* Existing Categories */}
      <div className="card w-full bg-base-100 shadow-md border border-base-200 max-h-[400px] overflow-y-auto mt-10">
        <div className="card-body">
          <h2 className="card-title text-lg font-bold mb-3">Existing Categories</h2>

          {categoriesLoading ? (
            <p>Loading categories...</p>
          ) : categoriesError ? (
            <p className="text-error">⚠️ {categoriesError}</p>
          ) : categories.length === 0 ? (
            <p>No categories found.</p>
          ) : (
            <ul className="flex flex-col gap-2 max-h-[300px]">
              {categories.map((cat) => (
                <li
                  key={cat.id}
                  className="px-3 py-2 bg-base-200 rounded-md shadow-sm flex justify-between items-center"
                >
                  {editId === cat.id ? (
                    <>
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="input input-bordered input-sm w-full mr-2"
                      />
                      <div className="flex gap-2">
                        <button
                          className="text-success hover:text-success/80"
                          onClick={() => handleSaveEdit(cat.id)}
                        >
                          <Check size={18} />
                        </button>
                        <button
                          className="text-error hover:text-error/80"
                          onClick={handleCancelEdit}
                        >
                          <X size={18} />
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="truncate">{cat.name}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(cat)}
                          className="text-primary hover:text-primary/80"
                        >
                          <Edit size={18} />
                        </button>
                        <button
                          onClick={() => {
                            setDeleteId(cat.id);
                            setIsModalOpen(true);
                          }}
                          className="text-error hover:text-error/80"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <ConfirmModal
        message={`Are you sure you want to delete this category? This action cannot be undone.`}
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onCancel={() => setIsModalOpen(false)}
        isOpen={isModalOpen}
        buttonText="Delete"
        isLoading={isDeleting}
      />
    </div>
  );
}
