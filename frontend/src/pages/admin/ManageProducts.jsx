import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { fetchAllProductsAdmin, deleteProduct, updateProduct } from "../../services/api.js";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await fetchAllProductsAdmin();
      setProducts(data);
    } catch (err) {
      toast.error("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleToggleActive = async (product) => {
    const action = product.isActive ? "hide" : "restore";
    if (!window.confirm(`${action === "hide" ? "Remove" : "Restore"} "${product.name}" ${action === "hide" ? "from" : "to"} the storefront?`)) return;
    try {
      if (product.isActive) {
        await deleteProduct(product._id); // soft delete: sets isActive=false
      } else {
        const fd = new FormData();
        fd.append("isActive", "true");
        await updateProduct(product._id, fd);
      }
      toast.success(action === "hide" ? "Product removed from storefront" : "Product restored");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || `Failed to ${action} product`);
    }
  };

  const handleHardDelete = async (id, name) => {
    if (!window.confirm(`Permanently delete "${name}" and its images? This cannot be undone.`)) return;
    try {
      await deleteProduct(id, true);
      toast.success("Product permanently deleted");
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete product");
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl">Products</h1>
        <Link to="/admin/products/new" className="btn-primary">+ Add Product</Link>
      </div>

      <div className="bg-white border border-mist rounded-2xl overflow-hidden">
        {loading ? (
          <p className="p-6 text-sm text-ink/50">Loading...</p>
        ) : products.length === 0 ? (
          <p className="p-6 text-sm text-ink/50">No products yet. Add your first one.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-mist/40 text-left text-ink/50">
              <tr>
                <th className="p-4 font-medium">Product</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Price</th>
                <th className="p-4 font-medium">Stock</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-mist">
                  <td className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-mist overflow-hidden shrink-0">
                      {p.images?.[0] && <img src={p.images[0]} alt="" className="w-full h-full object-cover" />}
                    </div>
                    <span className="font-medium">{p.name}</span>
                  </td>
                  <td className="p-4 text-ink/60">{p.category?.name}</td>
                  <td className="p-4">
                    ₹{p.finalPrice}
                    {p.discountPercent > 0 && <span className="text-clay text-xs ml-1">(-{p.discountPercent}%)</span>}
                  </td>
                  <td className="p-4">{p.stock}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${p.isActive ? "bg-bottle/10 text-bottle" : "bg-clay/10 text-clay"}`}>
                      {p.isActive ? "Live" : "Hidden"}
                    </span>
                  </td>
                  <td className="p-4 text-right space-x-3">
                    <Link to={`/admin/products/${p._id}/edit`} className="text-ink/70 hover:text-brass font-medium">Edit</Link>
                    <button onClick={() => handleToggleActive(p)} className="text-ink/70 hover:text-clay font-medium">
                      {p.isActive ? "Hide" : "Restore"}
                    </button>
                    <button onClick={() => handleHardDelete(p._id, p.name)} className="text-clay font-medium">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default ManageProducts;
