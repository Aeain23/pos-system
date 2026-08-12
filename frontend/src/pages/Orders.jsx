import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import { getOrders } from "../services/orderApi";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // =========================================================
  // FETCH ORDERS
  // =========================================================

  async function fetchOrders() {
    try {
      setLoading(true);
      setError("");

      const data = await getOrders();
      console.log("Orders loaded:", data);

      const orderList = Array.isArray(data) ? data : data?.results || [];
      setOrders(orderList);
    } catch (err) {
      console.error("Failed to fetch orders:", err);
      setError("Unable to load orders from server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const loadOrders = async () => {
      await fetchOrders();
    };

    void loadOrders();
  }, []);

  // =========================================================
  // FILTER ORDERS BY SEARCH
  // =========================================================

  const filteredOrders = orders.filter((order) => {
    const keyword = search.toLowerCase().trim();
    if (!keyword) return true;

    return (
      order.order_number?.toLowerCase().includes(keyword) ||
      order.payment_method?.toLowerCase().includes(keyword) ||
      order.status?.toLowerCase().includes(keyword)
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
                <h1 className="text-2xl font-bold text-slate-900">Orders</h1>
                <p className="mt-1 text-sm text-slate-500">
                  Manage and view all customer transaction history
                </p>
              </div>

              <button
                type="button"
                onClick={fetchOrders}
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
                  <p className="text-sm font-medium text-slate-500">Loading orders...</p>
                </div>
              </div>
            )}

            {/* Error Message */}
            {!loading && error && (
              <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-center text-sm font-medium text-red-600">
                {error}
                <button
                  onClick={fetchOrders}
                  className="ml-3 font-semibold underline hover:text-red-800"
                >
                  Try again
                </button>
              </div>
            )}

            {/* Empty State */}
            {!loading && !error && filteredOrders.length === 0 && (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
                <p className="text-3xl">🧾</p>
                <h3 className="mt-2 text-base font-bold text-slate-800">No orders found</h3>
                <p className="mt-1 text-xs text-slate-400">
                  {search ? "No matches for your search keyword." : "Completed orders will appear here."}
                </p>
              </div>
            )}

            {/* Orders Table */}
            {!loading && !error && filteredOrders.length > 0 && (
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm text-slate-600">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <tr>
                        <th className="px-6 py-4">Order Number</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Payment</th>
                        <th className="px-6 py-4">Items</th>
                        <th className="px-6 py-4">Total</th>
                        <th className="px-6 py-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredOrders.map((order) => (
                        <tr key={order.id || order.order_number} className="hover:bg-slate-50/80 transition">
                          {/* Order Number */}
                          <td className="whitespace-nowrap px-6 py-4 font-semibold text-slate-900">
                            {order.order_number}
                          </td>

                          {/* Date */}
                          <td className="whitespace-nowrap px-6 py-4 text-xs text-slate-500">
                            {order.created_at
                              ? new Date(order.created_at).toLocaleString()
                              : "N/A"}
                          </td>

                          {/* Payment Method */}
                          <td className="whitespace-nowrap px-6 py-4 capitalize text-slate-700">
                            {order.payment_method || "Cash"}
                          </td>

                          {/* Order Items Count / Summary */}
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                              {order.items?.length || 0} item(s)
                            </span>
                          </td>

                          {/* Total */}
                          <td className="whitespace-nowrap px-6 py-4 font-bold text-slate-900">
                            ${Number(order.total || 0).toFixed(2)}
                          </td>

                          {/* Status Badge */}
                          <td className="whitespace-nowrap px-6 py-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
                                order.status === "completed"
                                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                  : "bg-amber-50 text-amber-700 border border-amber-200"
                              }`}
                            >
                              {order.status || "Completed"}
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