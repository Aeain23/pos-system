import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getProducts } from "../services/productApi";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // =========================================================
  // FETCH PRODUCTS
  // =========================================================

  useEffect(() => {
    fetchProducts();
  }, []);

  async function fetchProducts() {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      const productList = Array.isArray(data) ? data : data?.results || [];
      setProducts(productList);
    } catch (err) {
      console.error("Failed to load products:", err);
      setError("Unable to load products from server.");
    } finally {
      setLoading(false);
    }
  };

  // =========================================================
  // FILTER PRODUCTS
  // =========================================================

  const filteredProducts = products.filter((product) => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return true;

    return (
      product.name?.toLowerCase().includes(keyword) ||
      product.sku?.toLowerCase().includes(keyword) ||
      product.category_name?.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <div className="flex flex-1 flex-col min-w-0">
        <Topbar search={search} setSearch={setSearch} />

        <main className="flex-1 p-4 lg:p-6 relative">
          <div className="mx-auto max-w-350">
            {/* Header */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Products Catalog</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Manage your store's products, pricing, and details
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={fetchProducts}
                  className="rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50"
                >
                  🔄 Refresh
                </button>
                {/* <button
                  type="button"
                  onClick={openAddModal}
                  className="rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-700"
                >
                  + Add New Product
                </button> */}
              </div>
            </div>

            {/* Loading / Error States */}
            {loading && (
              <div className="flex justify-center p-12">
                <div className="text-center">
                  <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
                  <p className="text-sm font-medium text-slate-500">Loading products...</p>
                </div>
              </div>
            )}

            {!loading && error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-600">
                {error}
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredProducts.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-3xl">🏷️</p>
                <h3 className="mt-2 text-base font-bold text-slate-800">No products found</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {search ? "Try adjusting your search." : "Click 'Add New Product' to get started."}
                </p>
              </div>
            )}

            {/* Data Table */}
            {!loading && !error && filteredProducts.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-6 py-4">Product Details</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Price</th>
                        <th className="px-6 py-4">Stock</th>
                        {/* <th className="px-6 py-4 text-right">Actions</th> */}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredProducts.map((product) => (
                        <tr key={product.id} className="hover:bg-slate-50/80 transition">
                          
                          {/* Details (Name + SKU) */}
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="h-10 w-10 shrink-0 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden">
                                {product.image_url ? (
                                  <img src={product.image_url} alt={product.name} className="h-full w-full object-cover" />
                                ) : (
                                  <span className="text-lg">📦</span>
                                )}
                              </div>
                              <div>
                                <p className="font-semibold text-slate-900">{product.name}</p>
                                <p className="text-xs font-mono text-slate-500">SKU: {product.sku || "N/A"}</p>
                              </div>
                            </div>
                          </td>

                          {/* Category */}
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                              {product.category_name || "Uncategorized"}
                            </span>
                          </td>

                          {/* Price */}
                          <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                            ${Number(product.selling_price || 0).toFixed(2)}
                          </td>

                          {/* Stock */}
                          <td className="whitespace-nowrap px-6 py-4">
                            <span className={`font-semibold ${product.stock_quantity > 5 ? "text-emerald-600" : product.stock_quantity > 0 ? "text-amber-600" : "text-red-600"}`}>
                              {product.stock_quantity || 0}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
