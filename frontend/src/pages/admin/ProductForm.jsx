import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import {
  fetchCategories,
  fetchProductById,
  createProduct,
  updateProduct,
} from "../../services/api.js";

const emptyForm = {
  name: "",
  description: "",
  frameType: "Full Rim",
  material: "",
  gender: "Unisex",
  price: "",
  discountPercent: "0",
  category: "",
  stock: "0",
  sku: "",
  isFeatured: false,
};

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [categories, setCategories] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [imagesToRemove, setImagesToRemove] = useState([]);
  const [newFiles, setNewFiles] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCategories().then((res) => setCategories(res.data));
    if (isEdit) {
      fetchProductById(id).then(({ data }) => {
        setForm({
          name: data.name,
          description: data.description,
          frameType: data.frameType,
          material: data.material || "",
          gender: data.gender,
          price: data.price,
          discountPercent: data.discountPercent,
          category: data.category?._id || "",
          stock: data.stock,
          sku: data.sku || "",
          isFeatured: data.isFeatured,
        });
        setExistingImages(data.images || []);
      });
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const toggleRemoveImage = (img) => {
    setImagesToRemove((prev) => (prev.includes(img) ? prev.filter((i) => i !== img) : [...prev, img]));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.description || !form.price || !form.category) {
      toast.error("Please fill in name, description, price and category.");
      return;
    }

    const fd = new FormData();
    Object.entries(form).forEach(([key, value]) => fd.append(key, value));
    if (imagesToRemove.length > 0) fd.append("removeImages", imagesToRemove.join(","));
    newFiles.forEach((file) => fd.append("images", file));

    setSubmitting(true);
    try {
      if (isEdit) {
        await updateProduct(id, fd);
        toast.success("Product updated");
      } else {
        await createProduct(fd);
        toast.success("Product created");
      }
      navigate("/admin/products");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl mb-6">{isEdit ? "Edit Product" : "Add Product"}</h1>

      <form onSubmit={handleSubmit} className="bg-white border border-mist rounded-2xl p-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Product Name *</label>
          <input name="name" value={form.name} onChange={handleChange} required
            className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">Description *</label>
          <textarea name="description" value={form.description} onChange={handleChange} required rows={3}
            className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Price (₹) *</label>
            <input type="number" min="0" step="0.01" name="price" value={form.price} onChange={handleChange} required
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Discount (%)</label>
            <input type="number" min="0" max="90" name="discountPercent" value={form.discountPercent} onChange={handleChange}
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Category *</label>
            <select name="category" value={form.category} onChange={handleChange} required
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm bg-white focus:outline-none focus:border-brass">
              <option value="">Select...</option>
              {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Stock Quantity *</label>
            <input type="number" min="0" name="stock" value={form.stock} onChange={handleChange} required
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Frame Type</label>
            <select name="frameType" value={form.frameType} onChange={handleChange}
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm bg-white focus:outline-none focus:border-brass">
              <option>Full Rim</option><option>Half Rim</option><option>Rimless</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Fits</label>
            <select name="gender" value={form.gender} onChange={handleChange}
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm bg-white focus:outline-none focus:border-brass">
              <option>Unisex</option><option>Men</option><option>Women</option><option>Kids</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-ink/70 mb-1">Material</label>
            <input name="material" value={form.material} onChange={handleChange} placeholder="Acetate"
              className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">SKU (optional)</label>
          <input name="sku" value={form.sku} onChange={handleChange}
            className="w-full rounded-lg border border-mist px-3 py-2 text-sm focus:outline-none focus:border-brass" />
        </div>

        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
          Show in "Featured Frames" on the homepage
        </label>

        {existingImages.length > 0 && (
          <div>
            <p className="text-sm font-medium text-ink/70 mb-2">Existing Images (tick to remove)</p>
            <div className="flex flex-wrap gap-3">
              {existingImages.map((img) => (
                <label key={img} className="relative cursor-pointer">
                  <img src={img} alt="" className={`w-20 h-20 object-cover rounded-lg border-2 ${imagesToRemove.includes(img) ? "border-clay opacity-50" : "border-transparent"}`} />
                  <input type="checkbox" className="absolute top-1 right-1" checked={imagesToRemove.includes(img)} onChange={() => toggleRemoveImage(img)} />
                </label>
              ))}
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-ink/70 mb-1">
            {isEdit ? "Add More Images" : "Product Images"} (up to 5, JPG/PNG/WebP)
          </label>
          <input type="file" accept="image/jpeg,image/png,image/webp" multiple
            onChange={(e) => setNewFiles(Array.from(e.target.files))}
            className="w-full text-sm" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate("/admin/products")} className="btn-outline flex-1">Cancel</button>
          <button type="submit" disabled={submitting} className="btn-primary flex-1">
            {submitting ? "Saving..." : isEdit ? "Save Changes" : "Create Product"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;
