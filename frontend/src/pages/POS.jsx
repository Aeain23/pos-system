import { useNavigate } from "react-router-dom";
import { createOrder } from "../services/orderApi";
import { useEffect, useMemo, useState } from "react";
import { useTheme } from "../context/ThemeContext"; // 1. Import Theme Hook

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import CategoryTabs from "../components/CategoryTabs";
import ProductGrid from "../components/ProductGrid";
import Cart from "../components/Cart";

import { getProducts } from "../services/productApi";
import { getCategories } from "../services/categoryApi";

export default function POS() {
  const navigate = useNavigate();
  const { theme } = useTheme(); // 2. Access active theme state
  const isDark = theme === "dark";
 
  // =========================================================
  // PRODUCTS
  // =========================================================

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // =========================================================
  // CATEGORIES
  // =========================================================

  const [categories, setCategories] = useState(["All"]);
  const [categoryLoading, setCategoryLoading] = useState(true);

  // =========================================================
  // SEARCH & FILTER
  // =========================================================

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // =========================================================
  // CART
  // =========================================================

  const [cart, setCart] = useState([]);

  // =========================================================
  // LOAD DATA
  // =========================================================

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();
      const productList = Array.isArray(data) ? data : data?.results || [];

      setProducts(productList);
    } catch (err) {
      console.error("Failed to load products:", err);
      setError("Unable to load products. Please check the server.");
    } finally {
      setLoading(false);
    }
  }

  async function loadCategories() {
    try {
      setCategoryLoading(true);

      const data = await getCategories();
      const categoryList = Array.isArray(data) ? data : data?.results || [];

      const categoryNames = categoryList
        .map((category) => category.name)
        .filter(Boolean);

      setCategories(["All", ...categoryNames]);
    } catch (err) {
      console.error("Failed to load categories:", err);

      const fallbackCategories = products
        .map((product) => product.category_name)
        .filter(Boolean);

      setCategories(["All", ...Array.from(new Set(fallbackCategories))]);
    } finally {
      setCategoryLoading(false);
    }
  }

  async function fetchData() {
    await Promise.all([loadProducts(), loadCategories()]);
  }

  useEffect(() => {
    const loadInitialData = async () => {
      await fetchData();
    };

    void loadInitialData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // =========================================================
  // FILTER PRODUCTS
  // =========================================================

  const filteredProducts = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    return products.filter((product) => {
      const categoryMatch =
        selectedCategory === "All" ||
        product.category_name === selectedCategory;

      const searchMatch =
        !keyword ||
        product.name?.toLowerCase().includes(keyword) ||
        product.sku?.toLowerCase().includes(keyword) ||
        product.barcode?.toLowerCase().includes(keyword);

      return categoryMatch && searchMatch;
    });
  }, [products, selectedCategory, search]);

  // =========================================================
  // CART ACTIONS
  // =========================================================

  const addToCart = (product) => {
    const stock = Number(product.stock_quantity ?? 0);
    if (stock <= 0) return;

    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        if (existingProduct.quantity >= stock) return currentCart;

        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const increaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart.map((item) => {
        if (item.id !== id) return item;
        const stock = Number(item.stock_quantity ?? 0);
        if (item.quantity >= stock) return item;

        return { ...item, quantity: item.quantity + 1 };
      })
    );
  };

  const decreaseQuantity = (id) => {
    setCart((currentCart) =>
      currentCart
        .map((item) => {
          if (item.id !== id) return item;
          return { ...item, quantity: item.quantity - 1 };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    try {
      const order = await createOrder({
        cart,
        paymentMethod: "cash",
        discount: 0,
      });

      setCart([]);
      await loadProducts();
      alert(`Order ${order.order_number} created successfully!`);
    } catch (error) {
      console.error("Checkout failed:", error);
      alert(error.response?.data?.detail || "Checkout failed.");
    }
  };

  // =========================================================
  // LOADING / ERROR STATES
  // =========================================================

  if (loading) {
    return (
      <div
        className={`flex min-h-screen items-center justify-center transition-colors ${
          isDark ? "bg-zinc-900 text-zinc-200" : "bg-slate-100 text-slate-600"
        }`}
      >
        <div className="text-center">
          <div
            className={`mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 ${
              isDark
                ? "border-zinc-700 border-t-blue-500"
                : "border-slate-200 border-t-blue-600"
            }`}
          />
          <p className="font-medium">Loading products...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className={`flex min-h-screen items-center justify-center p-6 transition-colors ${
          isDark ? "bg-zinc-900" : "bg-slate-100"
        }`}
      >
        <div
          className={`w-full max-w-md rounded-2xl p-8 text-center shadow-sm border ${
            isDark
              ? "bg-zinc-800 border-zinc-700 text-zinc-100"
              : "bg-white border-slate-200 text-slate-900"
          }`}
        >
          <div
            className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full text-3xl ${
              isDark ? "bg-red-900/30" : "bg-red-50"
            }`}
          >
            ⚠️
          </div>
          <h2 className="mt-4 text-lg font-bold">Unable to load products</h2>
          <p
            className={`mt-2 text-sm ${
              isDark ? "text-zinc-400" : "text-slate-500"
            }`}
          >
            {error}
          </p>
          <button
            type="button"
            onClick={fetchData}
            className="mt-6 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =========================================================
  // MAIN POS UI
  // =========================================================

  return (
    <div
      className={`flex min-h-screen transition-colors duration-200 ${
        isDark ? "bg-zinc-900 text-zinc-100" : "bg-slate-100 text-slate-900"
      }`}
    >
      {/* 1. Sidebar */}
      <Sidebar />

      {/* 2. Main Content Wrapper */}
      <div className="flex flex-1 flex-col min-w-0">
        <Topbar search={search} setSearch={setSearch} />

        <main className="flex-1 p-4 lg:p-6">
          <div className="mx-auto max-w-[1800px]">
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">

              {/* PRODUCTS SECTION */}
              <section className="min-w-0">

                {/* Header with Back & Navigation */}
                <div className="mb-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigate(-1)}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl shadow-sm transition border ${
                          isDark
                            ? "bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700 hover:text-white"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                        title="Go Back"
                      >
                        <svg
                          className="h-5 w-5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M10 19l-7-7m0 0l7-7m-7 7h18"
                          />
                        </svg>
                      </button>

                      <div>
                        <h1 className={`text-xl font-bold ${isDark ? "text-zinc-100" : "text-slate-900"}`}>
  Point of Sale
</h1>
                        <p
                          className={`mt-0.5 text-sm ${
                            isDark ? "text-zinc-400" : "text-slate-400"
                          }`}
                        >
                          {filteredProducts.length} products available
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate("/dashboard")}
                        className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm transition border ${
                          isDark
                            ? "bg-zinc-800 border-zinc-700 text-zinc-200 hover:bg-zinc-700"
                            : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50"
                        }`}
                      >
                        Dashboard
                      </button>

                      <div className="relative md:hidden flex-1">
                        <input
                          type="text"
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          placeholder="Search products..."
                          className={`w-full rounded-xl border px-4 py-2 text-sm outline-none transition-colors ${
                            isDark
                              ? "bg-zinc-800 border-zinc-700 text-zinc-100 placeholder-zinc-500 focus:border-blue-500"
                              : "bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:border-blue-500"
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* CATEGORY TABS */}
                <div className="mb-5">
                  {categoryLoading ? (
                    <div className="flex gap-2 overflow-x-auto">
                      <div
                        className={`h-10 w-20 animate-pulse rounded-xl ${
                          isDark ? "bg-zinc-800" : "bg-slate-200"
                        }`}
                      />
                      <div
                        className={`h-10 w-24 animate-pulse rounded-xl ${
                          isDark ? "bg-zinc-800" : "bg-slate-200"
                        }`}
                      />
                      <div
                        className={`h-10 w-24 animate-pulse rounded-xl ${
                          isDark ? "bg-zinc-800" : "bg-slate-200"
                        }`}
                      />
                    </div>
                  ) : (
                    <CategoryTabs
                      categories={categories}
                      selectedCategory={selectedCategory}
                      onSelect={setSelectedCategory}
                    />
                  )}
                </div>

                {/* FILTER INFO */}
                {(search || selectedCategory !== "All") && (
                  <div className="mb-4 flex flex-wrap items-center gap-2">
                    {search && (
                      <div
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                          isDark
                            ? "bg-blue-900/40 text-blue-300"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        Search: "{search}"
                      </div>
                    )}
                    {selectedCategory !== "All" && (
                      <div
                        className={`rounded-lg px-3 py-1.5 text-xs font-medium ${
                          isDark
                            ? "bg-blue-900/40 text-blue-300"
                            : "bg-blue-50 text-blue-600"
                        }`}
                      >
                        Category: {selectedCategory}
                      </div>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setSelectedCategory("All");
                      }}
                      className={`text-xs font-medium transition-colors ${
                        isDark
                          ? "text-zinc-500 hover:text-red-400"
                          : "text-slate-400 hover:text-red-500"
                      }`}
                    >
                      Clear filters
                    </button>
                  </div>
                )}

                {/* PRODUCT GRID */}
                <ProductGrid products={filteredProducts} onAdd={addToCart} />

              </section>

              {/* CART SIDEBAR */}
              <aside className="min-w-0 xl:sticky xl:top-6 xl:h-[calc(100vh-3rem)]">
                <Cart
                  cart={cart}
                  onIncrease={increaseQuantity}
                  onDecrease={decreaseQuantity}
                  onRemove={removeFromCart}
                  onClear={clearCart}
                  onCheckout={handleCheckout}
                />
              </aside>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}