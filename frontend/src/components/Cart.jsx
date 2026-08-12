// import {
//   Minus,
//   Plus,
//   Trash2,
//   CreditCard,
// } from "lucide-react";

// export default function Cart({
//   cart,
//   onIncrease,
//   onDecrease,
//   onRemove,
//   onCheckout,
// }) {
//   const subtotal = cart.reduce(
//     (total, item) =>
//       total + item.price * item.quantity,
//     0
//   );

//   const discount = 0;

//   const tax = Math.round(
//     (subtotal - discount) * 0.05
//   );

//   const total = subtotal - discount + tax;

//   return (
//     <div className="flex h-full flex-col bg-white">
      
//       <div className="border-b border-slate-100 p-5">
//         <div className="flex items-center justify-between">
//           <div>
//             <h2 className="text-lg font-bold">
//               Current Order
//             </h2>

//             <p className="text-xs text-slate-400">
//               {cart.length} items
//             </p>
//           </div>

//           {cart.length > 0 && (
//             <button className="text-xs font-medium text-red-500">
//               Clear
//             </button>
//           )}
//         </div>
//       </div>

//       <div className="flex-1 space-y-3 overflow-y-auto p-5">
//         {cart.length === 0 ? (
//           <div className="flex h-full flex-col items-center justify-center text-center">
//             <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100 text-3xl">
//               🛒
//             </div>

//             <p className="font-medium text-slate-700">
//               Your cart is empty
//             </p>

//             <p className="mt-1 text-xs text-slate-400">
//               Select products to start an order
//             </p>
//           </div>
//         ) : (
//           cart.map((item) => (
//             <div
//               key={item.id}
//               className="rounded-xl bg-slate-50 p-3"
//             >
//               <div className="flex gap-3">
//                 <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-2xl">
//                   {item.emoji}
//                 </div>

//                 <div className="min-w-0 flex-1">
//                   <div className="flex justify-between gap-2">
//                     <p className="truncate text-sm font-semibold">
//                       {item.name}
//                     </p>

//                     <button
//                       onClick={() => onRemove(item.id)}
//                       className="text-slate-400 hover:text-red-500"
//                     >
//                       <Trash2 size={15} />
//                     </button>
//                   </div>

//                   <p className="mt-1 text-xs text-slate-400">
//                     {item.price.toLocaleString()} MMK
//                   </p>

//                   <div className="mt-2 flex items-center justify-between">
//                     <div className="flex items-center rounded-lg border border-slate-200 bg-white">
//                       <button
//                         onClick={() => onDecrease(item.id)}
//                         className="p-1.5 hover:bg-slate-100"
//                       >
//                         <Minus size={13} />
//                       </button>

//                       <span className="w-7 text-center text-xs font-semibold">
//                         {item.quantity}
//                       </span>

//                       <button
//                         onClick={() => onIncrease(item.id)}
//                         className="p-1.5 hover:bg-slate-100"
//                       >
//                         <Plus size={13} />
//                       </button>
//                     </div>

//                     <p className="text-sm font-bold">
//                       {(item.price * item.quantity).toLocaleString()} MMK
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))
//         )}
//       </div>

//       <div className="border-t border-slate-100 p-5">
//         <div className="space-y-2 text-sm">
//           <div className="flex justify-between">
//             <span className="text-slate-500">
//               Subtotal
//             </span>

//             <span className="font-medium">
//               {subtotal.toLocaleString()} MMK
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-slate-500">
//               Discount
//             </span>

//             <span className="font-medium">
//               {discount.toLocaleString()} MMK
//             </span>
//           </div>

//           <div className="flex justify-between">
//             <span className="text-slate-500">
//               Tax (5%)
//             </span>

//             <span className="font-medium">
//               {tax.toLocaleString()} MMK
//             </span>
//           </div>
//         </div>

//         <div className="my-4 border-t border-dashed border-slate-200" />

//         <div className="flex items-center justify-between">
//           <span className="font-semibold">
//             Total
//           </span>

//           <span className="text-xl font-bold text-blue-600">
//             {total.toLocaleString()} MMK
//           </span>
//         </div>

//         <button
//           disabled={cart.length === 0}
//           onClick={onCheckout}
//           className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
//         >
//           <CreditCard size={18} />

//           Checkout
//         </button>
//       </div>
//     </div>
//   );
// }
import {
  Minus,
  Plus,
  Trash2,
  CreditCard,
  ShoppingCart,
} from "lucide-react";

export default function Cart({
  cart,
  onIncrease,
  onDecrease,
  onRemove,
  onClear,
  onCheckout,
}) {
  const subtotal = cart.reduce(
    (total, item) =>
      total +
      Number(item.selling_price) *
        item.quantity,
    0
  );

  const discount = 0;

  const tax = Math.round(
    (subtotal - discount) * 0.05
  );

  const total =
    subtotal - discount + tax;

  const totalItems = cart.reduce(
    (total, item) =>
      total + item.quantity,
    0
  );

  return (
    <div className="flex h-full min-h-[500px] flex-col overflow-hidden rounded-2xl bg-white shadow-sm">
      {/* Header */}

      <div className="border-b border-slate-100 p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Current Order
            </h2>

            <p className="text-xs text-slate-400">
              {totalItems} items
            </p>
          </div>

          {cart.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-xs font-medium text-red-500 hover:text-red-600"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Cart Items */}

      <div className="flex-1 space-y-3 overflow-y-auto p-5">
        {cart.length === 0 ? (
          <div className="flex h-full min-h-64 flex-col items-center justify-center text-center">
            <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
              <ShoppingCart
                size={32}
                className="text-slate-400"
              />
            </div>

            <p className="font-medium text-slate-700">
              Your cart is empty
            </p>

            <p className="mt-1 text-xs text-slate-400">
              Select products to start an order
            </p>
          </div>
        ) : (
          cart.map((item) => {
            const price = Number(
              item.selling_price
            );

            return (
              <div
                key={item.id}
                className="rounded-xl bg-slate-50 p-3"
              >
                <div className="flex gap-3">
                  {/* Image */}

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-2xl">
                        📦
                      </span>
                    )}
                  </div>

                  {/* Info */}

                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <p className="truncate text-sm font-semibold text-slate-800">
                        {item.name}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          onRemove(item.id)
                        }
                        className="text-slate-400 hover:text-red-500"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>

                    <p className="mt-1 text-xs text-slate-400">
                      {price.toLocaleString()} MMK
                    </p>

                    {/* Quantity */}

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-slate-200 bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            onDecrease(item.id)
                          }
                          className="p-1.5 hover:bg-slate-100"
                        >
                          <Minus size={13} />
                        </button>

                        <span className="w-7 text-center text-xs font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() =>
                            onIncrease(item.id)
                          }
                          disabled={
                            item.quantity >=
                            Number(
                              item.stock_quantity
                            )
                          }
                          className="p-1.5 hover:bg-slate-100 disabled:opacity-30"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <p className="text-sm font-bold text-slate-900">
                        {(
                          price *
                          item.quantity
                        ).toLocaleString()}{" "}
                        MMK
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Summary */}

      <div className="border-t border-slate-100 p-5">
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">
              Subtotal
            </span>

            <span className="font-medium">
              {subtotal.toLocaleString()} MMK
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              Discount
            </span>

            <span className="font-medium">
              {discount.toLocaleString()} MMK
            </span>
          </div>

          <div className="flex justify-between">
            <span className="text-slate-500">
              Tax (5%)
            </span>

            <span className="font-medium">
              {tax.toLocaleString()} MMK
            </span>
          </div>
        </div>

        <div className="my-4 border-t border-dashed border-slate-200" />

        <div className="flex items-center justify-between">
          <span className="font-semibold">
            Total
          </span>

          <span className="text-xl font-bold text-blue-600">
            {total.toLocaleString()} MMK
          </span>
        </div>

        <button
          type="button"
          disabled={cart.length === 0}
          onClick={onCheckout}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <CreditCard size={18} />

          Checkout
        </button>
      </div>
    </div>
  );
}