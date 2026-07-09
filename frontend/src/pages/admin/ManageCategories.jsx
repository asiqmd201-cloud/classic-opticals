import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { fetchCategories, createCategory, updateCategory, deleteCategory } from "../../services/api.js";

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);

  const load = () => fetchCategories().then((res) => setCategories(res.data));

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setName("");
    setDescription("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim()) return toast.error("Category name is required");
    try {
      if (editingId) {
        await updateCategory(editingId, { name, description });
        toast.success("Category updated");
      } else {
        await createCategory({ name, description });
        toast.success("Category created");
      }
      resetForm();
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save category");
    }
  };

  const handleEdit = (cat) => {
    setEditingId(cat._id);
    setName(cat.name);
    setDescription(cat.description || "");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this category? Products using it must be reassigned first.")) return;
    try {
      await deleteCategory(id);
      toast.success("Category deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete category");
    }
  };

  return (
    <div>
      <h1 className="text-2xl mb-6">Categories</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 space-y-4 h-fit">
          <h2 className="font-display text-lg">{editingId ? "Edit Category" : "New Category"}</h2>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={2}
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
          <div className="flex gap-2">
            {editingId && <button type="button" onClick={resetForm} className="btn-outline flex-1">Cancel</button>}
            <button type="submit" className="btn-primary flex-1">{editingId ? "Update" : "Add"}</button>
          </div>
        </form>

        <div className="md:col-span-2 bg-white border border-mist rounded-2xl divide-y divide-mist">
          {categories.length === 0 ? (
            <p className="p-6 text-sm text-ink/50">No categories yet.</p>
          ) : (
            categories.map((cat) => (
              <div key={cat._id} className="p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{cat.name}</p>
                  <p className="text-xs text-ink/40">{cat.description}</p>
                </div>
                <div className="space-x-3 text-sm">
                  <button onClick={() => handleEdit(cat)} className="text-ink/70 hover:text-brass font-medium">Edit</button>
                  <button onClick={() => handleDelete(cat._id)} className="text-clay font-medium">Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageCategories;
