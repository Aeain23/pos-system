// import { ShoppingCart } from "lucide-react";

// export default function ProductCard({
//   product,
//   onAdd,
// }) {
//   const outOfStock = product.stock <= 0;

//   return (
//     <button
//       onClick={() => !outOfStock && onAdd(product)}
//       disabled={outOfStock}
//       className={`group rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-md ${
//         outOfStock ? "cursor-not-allowed opacity-50" : ""
//       }`}
//     >
//       <div className="flex h-32 items-center justify-center rounded-xl bg-slate-50 text-6xl">
//         {product.emoji}
//       </div>

//       <div className="mt-4">
//         <div className="flex items-start justify-between gap-2">
//           <div>
//             <h3 className="font-semibold text-slate-900">
//               {product.name}
//             </h3>

//             <p className="mt-1 text-xs text-slate-400">
//               {product.category}
//             </p>
//           </div>

//           <span className="text-xs text-slate-400">
//             {product.stock} left
//           </span>
//         </div>

//         <div className="mt-4 flex items-center justify-between">
//           <p className="font-bold text-blue-600">
//             {product.price.toLocaleString()} MMK
//           </p>

//           <span className="rounded-lg bg-blue-50 p-2 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
//             <ShoppingCart size={16} />
//           </span>
//         </div>
//       </div>
//     </button>
//   );
// }
import { ShoppingCart } from "lucide-react";

export default function ProductCard({
  product,
  onAdd,
}) {
  const stock = Number(product.stock_quantity ?? 0);
  const price = Number(product.selling_price ?? 0);

  const outOfStock = stock <= 0;

  const lowStock =
    stock > 0 &&
    stock <= Number(product.low_stock_threshold ?? 10);

  return (
    <button
      type="button"
      onClick={() => !outOfStock && onAdd(product)}
      disabled={outOfStock}
      className={`group w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition duration-200
        ${
          outOfStock
            ? "cursor-not-allowed opacity-50"
            : "hover:-translate-y-1 hover:border-blue-200 hover:shadow-md"
        }`}
    >
      {/* Product Image */}

      <div className="flex h-32 items-center justify-center overflow-hidden rounded-xl bg-slate-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-5xl">📦</span>
        )}
      </div>

      {/* Product Info */}

      <div className="mt-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900">
              {product.name}
            </h3>

            <p className="mt-1 text-xs text-slate-400">
              {product.category_name || "Uncategorized"}
            </p>
          </div>

          <span
            className={`shrink-0 text-xs font-medium ${
              outOfStock
                ? "text-red-500"
                : lowStock
                ? "text-orange-500"
                : "text-slate-400"
            }`}
          >
            {outOfStock
              ? "Out of stock"
              : `${stock} left`}
          </span>
        </div>

        {/* SKU */}

        <p className="mt-2 text-[11px] text-slate-400">
          SKU: {product.sku}
        </p>

        {/* Price */}

        <div className="mt-4 flex items-center justify-between">
          <p className="font-bold text-blue-600">
            {price.toLocaleString()} MMK
          </p>

          <span
            className={`rounded-lg p-2 transition ${
              outOfStock
                ? "bg-slate-100 text-slate-400"
                : "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white"
            }`}
          >
            <ShoppingCart size={16} />
          </span>
        </div>
      </div>
    </button>
  );
}