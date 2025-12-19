'use client'

import { useState, FormEvent, useEffect } from "react";
import { toast } from "react-toastify";
import { Edit, Trash2, Check, X } from "lucide-react";
import ConfirmModal from "../utlis/ConfirmModal";

interface AssetCategory {
  id: number;
  name: string;
}

export default function CreateAssetCategory() {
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
        body: JSON.stringify({ name: editName.trim().toLocaleLowerCase() }),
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
    <>
      <div className="h-screen flex-col gap-5 overflow-hidden">
        <div className="card w-full bg-base-100 shadow-xl border border-base-200 mt-6 h-fit">
          <div className="card-body gap-4">
            <h2 className="card-title text-3xl font-extrabold text-primary uppercase tracking-tight mb-12">
              Create New Asset Category
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control w-full flex flex-col">
                <label className="label">
                  <span className="label-text font-bold text-md text-base-content/70">
                    Asset Category Name
                  </span>
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Mechanical Equipment"
                  className={`input input-bordered focus:input-primary ${error ? "input-error" : ""}`}
                />
              </div>

              {error && (
                <div className="text-error text-sm font-medium px-1 mt-1">
                  ⚠️ {error}
                </div>
              )}

              <div className="card-actions justify-end mt-12">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn btn-primary shadow-lg"
                >
                  {loading ? (
                    <>
                      <span className="loading loading-spinner"></span>
                      Saving...
                    </>
                  ) : (
                    "Save Category"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="card w-full bg-base-100 shadow-xl border border-base-200 mt-8">
          <div className="card-body">
            <h3 className="text-xl font-extrabold text-base-content uppercase tracking-tight mb-2">
              Existing Categories
            </h3>
            
            <div className="divider mt-0 mb-4"></div>

            {/* Scrollable Container */}
            <div className="max-h-80 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
              {categoriesLoading ? (
                <div className="flex justify-center p-10">
                  <span className="loading loading-dots loading-lg text-primary"></span>
                </div>
              ) : categoriesError ? (
                <div className="alert alert-error shadow-sm">
                  <span>{categoriesError}</span>
                </div>
              ) : categories.length === 0 ? (
                <div className="text-center py-10 text-base-content/50 italic">
                  No categories found.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2">
                  <ul className="flex flex-col gap-2 flex-1">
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
                          <span>{cat.name}</span>
                          <div className="flex gap-6">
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
                </div>
              )}
            </div>

            <div className="card-actions justify-start mt-4">
              <div className="text-xs font-bold text-base-content/40 uppercase">
                Total: {categories.length} Categories
              </div>
            </div>
          </div>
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
    </>
  );
}
