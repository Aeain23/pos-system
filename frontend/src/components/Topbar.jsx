import {
  Bell,
  Search,
  Menu,
} from "lucide-react";

export default function Topbar({
  search = "",
  setSearch,
}) {
  return (
    <header className="flex min-h-20 items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div>
          <h2 className="text-xl font-bold text-slate-900">
            Point of Sale
          </h2>

          <p className="hidden text-sm text-slate-400 sm:block">
            Create a new order
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search */}

        <div className="relative hidden md:block">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) =>
              setSearch?.(e.target.value)
            }
            placeholder="Search..."
            className="w-48 rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:bg-white lg:w-64"
          />
        </div>

        {/* Notification */}

        <button
          type="button"
          className="relative rounded-xl p-2.5 hover:bg-slate-100"
        >
          <Bell size={20} />

          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        {/* User */}

        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600">
            AD
          </div>

          <div className="hidden sm:block">
            <p className="text-sm font-semibold">
              Admin
            </p>

            <p className="text-xs text-slate-400">
              Administrator
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}