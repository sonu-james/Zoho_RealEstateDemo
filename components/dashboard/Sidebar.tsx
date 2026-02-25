"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login");
  };

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Leads", path: "/dashboard/leads" },
    { name: "Properties", path: "/dashboard/properties" },
  ];

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-slate-300 flex flex-col p-5">

      {/* Logo */}
      <h1 className="text-2xl font-bold text-white mb-8">CRM</h1>

      {/* Vertical Menu */}
      <nav className="flex flex-col space-y-2">

        {menu.map((item) => {
          const isActive = pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`w-full px-4 py-3 rounded-lg transition-all duration-200
              ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          );
        })}

      </nav>

      {/* Logout at bottom */}
      <button
        onClick={logout}
        className="mt-auto w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-lg"
      >
        Logout
      </button>

    </aside>
  );
}