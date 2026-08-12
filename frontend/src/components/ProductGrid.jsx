// import ProductCard from "./ProductCard";

// export default function ProductGrid({
//   products,
//   onAdd,
// }) {
//   if (products.length === 0) {
//     return (
//       <div className="flex h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300">
//         <p className="text-slate-400">
//           No products found
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="grid grid-cols-2 gap-4 xl:grid-cols-3">
//       {products.map((product) => (
//         <ProductCard
//           key={product.id}
//           product={product}
//           onAdd={onAdd}
//         />
//       ))}
//     </div>
//   );
// }
import ProductCard from "./ProductCard";

export default function ProductGrid({
  products,
  onAdd,
}) {
  if (!products || products.length === 0) {
    return (
      <div className="flex min-h-64 items-center justify-center rounded-2xl border border-dashed border-slate-300">
        <div className="text-center">
          <div className="text-4xl">📦</div>

          <p className="mt-3 font-medium text-slate-600">
            No products found
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Try another search or category
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-3 2xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAdd={onAdd}
        />
      ))}
    </div>
  );
}