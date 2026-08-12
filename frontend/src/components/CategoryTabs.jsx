// export default function CategoryTabs({
//   categories = [],
//   selectedCategory,
//   onSelect,
// }) {
//   return (
//     <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
//       {categories.map((category) => {
//         const active = category === selectedCategory;

//         return (
//           <button
//             key={category}
//             type="button"
//             onClick={() => onSelect(category)}
//             className={`
//               whitespace-nowrap
//               rounded-xl
//               px-5
//               py-2.5
//               text-sm
//               font-medium
//               transition
//               duration-200
//               ${
//                 active
//                   ? "bg-blue-600 text-white shadow-sm"
//                   : "bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900"
//               }
//             `}
//           >
//             {category}
//           </button>
//         );
//       })}
//     </div>
//   );
// }
export default function CategoryTabs({
  categories = [],
  selectedCategory,
  onSelect,
}) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => {
        const active =
          category === selectedCategory;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`whitespace-nowrap rounded-xl px-5 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-blue-600 text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}