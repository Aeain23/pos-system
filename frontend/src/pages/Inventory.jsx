import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getProducts, updateProductStock } from "../services/productApi";

export default function Inventory() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // =========================================================
  // FETCH PRODUCTS
  // =========================================================

  const fetchInventory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();
      const productList = Array.isArray(data) ? data : data?.results || [];
      setProducts(productList);
    } catch (err) {
      console.error("Failed to load inventory:", err);
      setError("Unable to load inventory products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadInventory = async () => {
      await fetchInventory();
    };

    void loadInventory();
  }, []);

  // =========================================================
  // UPDATE STOCK (REDUCE / INCREASE)
  // =========================================================

  const handleStockChange = async (productId, currentQuantity, changeAmount) => {
    const newQuantity = currentQuantity + changeAmount;

    if (newQuantity < 0) {
      alert("Stock quantity cannot be less than 0.");
      return;
    }

    try {
      setUpdatingId(productId);

      // Call API to update backend
      await updateProductStock(productId, newQuantity);

      // Update state locally for fast UI response
      setProducts((prevProducts) =>
        prevProducts.map((prod) =>
          prod.id === productId
            ? { ...prod, stock_quantity: newQuantity }
            : prod
        )
      );
    } catch (err) {
      console.error("Failed to update stock:", err);
      alert(err.response?.data?.detail || "Failed to update product stock.");
    } finally {
      setUpdatingId(null);
    }
  };

  // =========================================================
  // FILTER PRODUCTS BY SEARCH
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
      {/* 1. Sidebar */}
      <Sidebar />

      {/* 2. Main Content Wrapper */}
      <div className="flex flex-1 flex-col min-w-0">
        <Topbar search={search} setSearch={setSearch} />

        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-350">

            {/* Header */}
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Inventory Management</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Monitor and adjust product stock levels
                </p>
              </div>

              <button
                type="button"
                onClick={fetchInventory}
                className="self-start rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50"
              >
                🔄 Refresh
              </button>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex justify-center p-12">
                <div className="text-center">
                  <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />
                  <p className="text-sm font-medium text-slate-500">Loading inventory...</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {!loading && error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-600">
                {error}
                <button
                  onClick={fetchInventory}
                  className="ml-3 font-semibold underline hover:text-red-800"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredProducts.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-3xl">📦</p>
                <h3 className="mt-2 text-base font-bold text-slate-800">No inventory products found</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {search ? "No products match your search query." : "Add products to manage inventory."}
                </p>
              </div>
            )}

            {/* Inventory Table */}
            {!loading && !error && filteredProducts.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-6 py-4">Product Name</th>
                        <th className="px-6 py-4">SKU</th>
                        <th className="px-6 py-4">Category</th>
                        <th className="px-6 py-4">Current Stock</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-center">Adjust Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredProducts.map((product) => {
                        const stock = Number(product.stock_quantity ?? 0);
                        const isUpdating = updatingId === product.id;

                        return (
                          <tr key={product.id} className="hover:bg-slate-50/80 transition">
                            {/* Product Name */}
                            <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                              {product.name}
                            </td>

                            {/* SKU */}
                            <td className="whitespace-nowrap px-6 py-4 text-xs font-mono text-slate-500">
                              {product.sku || "N/A"}
                            </td>

                            {/* Category */}
                            <td className="whitespace-nowrap px-6 py-4 text-slate-700">
                              {product.category_name || "Uncategorized"}
                            </td>

                            {/* Stock Quantity */}
                            <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                              {stock}
                            </td>

                            {/* Status Badge */}
                            <td className="whitespace-nowrap px-6 py-4">
                              {stock <= 0 ? (
                                <span className="inline-flex rounded-full bg-red-50 border border-red-200 px-2.5 py-1 text-xs font-semibold text-red-700">
                                  Out of Stock
                                </span>
                              ) : stock <= 5 ? (
                                <span className="inline-flex rounded-full bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-700">
                                  Low Stock
                                </span>
                              ) : (
                                <span className="inline-flex rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                                  In Stock
                                </span>
                              )}
                            </td>

                            {/* Stock Adjustment Controls */}
                            <td className="whitespace-nowrap px-6 py-4">
                              <div className="flex items-center justify-center gap-2">
                                {/* Reduce Stock Button */}
                                <button
                                  type="button"
                                  disabled={isUpdating || stock <= 0}
                                  onClick={() => handleStockChange(product.id, stock, -1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 active:bg-slate-200 disabled:opacity-40"
                                  title="Reduce stock by 1"
                                >
                                  -
                                </button>

                                <span className="w-8 text-center font-semibold text-xs text-slate-500">
                                  {isUpdating ? "..." : stock}
                                </span>

                                {/* Increase Stock Button */}
                                <button
                                  type="button"
                                  disabled={isUpdating}
                                  onClick={() => handleStockChange(product.id, stock, 1)}
                                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 active:bg-slate-200 disabled:opacity-40"
                                  title="Increase stock by 1"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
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