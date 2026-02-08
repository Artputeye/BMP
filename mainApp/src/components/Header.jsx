import React, { useState } from "react";
import { ShoppingCart, Menu, Search, User, X } from "lucide-react";

export default function Header({
  logo = "MyShop",
  cartCount = 0,
  onSearch = () => {},
  userName = null,
  onToggleSidebar = () => {},
}) {
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  function submitSearch(e) {
    e.preventDefault();
    onSearch(query.trim());
  }

  return (
    <header className="w-full bg-white/60 backdrop-blur-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo + Mobile menu button */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => {
                setMobileOpen(!mobileOpen);
                onToggleSidebar(!mobileOpen);
              }}
              aria-label="Open menu"
              className="p-2 rounded-md md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <a
              href="/"
              className="flex items-center gap-3 text-indigo-600 no-underline"
            >
              <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 text-white font-bold">
                {typeof logo === "string" ? logo.charAt(0) : logo}
              </div>
              <span className="hidden sm:inline-block font-semibold text-lg text-gray-900">
                {typeof logo === "string" ? logo : null}
              </span>
            </a>
          </div>

          {/* Center: Search (hidden on very small screens) */}
          <form
            onSubmit={submitSearch}
            className="flex-1 mx-6 hidden sm:flex items-center max-w-2xl"
          >
            <label htmlFor="site-search" className="sr-only">
              ค้นหาในร้าน
            </label>
            <div className="relative w-full">
              <input
                id="site-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder="ค้นหาสินค้า เช่น รองเท้าวิ่ง, สายชาร์จ..."
                className="w-full rounded-xl border border-gray-200 px-4 py-2 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                aria-label="ค้นหาสินค้า"
              />
              <button
                type="submit"
                aria-label="Search"
                className="absolute right-1 top-1/2 -translate-y-1/2 p-2 rounded-md hover:bg-gray-100 focus:outline-none"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Right: Actions */}
          <div className="flex items-center gap-4">
            {/* mobile search icon */}
            <div className="sm:hidden">
              <button
                onClick={() =>
                  document.getElementById("site-search")?.focus()
                }
                aria-label="ค้นหา"
                className="p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <Search size={18} />
              </button>
            </div>

            {/* Account */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                aria-haspopup="true"
                className="flex items-center gap-2 px-3 py-1 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                title={userName ? `บัญชีของ ${userName}` : "เข้าสู่ระบบ"}
                onClick={() =>
                  (window.location.href = userName ? "/account" : "/login")
                }
              >
                <User size={18} />
                <span className="text-sm text-gray-700">
                  {userName || "เข้าสู่ระบบ"}
                </span>
              </button>
            </div>

            {/* Cart */}
            <a
              href="/cart"
              className="relative flex items-center gap-2 p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="ตะกร้าสินค้า"
            >
              <ShoppingCart size={20} />
              <span className="hidden sm:inline text-sm">ตะกร้า</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[20px] h-5 px-1 text-xs bg-red-600 text-white rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </a>
          </div>
        </div>

        {/* Mobile search bar / mobile nav panel */}
        <div className={`mt-3 sm:hidden ${mobileOpen ? "block" : "hidden"}`}>
          <form onSubmit={submitSearch} className="flex items-center">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder="ค้นหาสินค้า"
              className="w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label="ค้นหาสินค้า"
            />
            <button
              type="submit"
              className="ml-2 p-2 rounded-md hover:bg-gray-100 focus:outline-none"
            >
              <Search size={18} />
            </button>
          </form>

          <nav className="mt-3 grid grid-cols-2 gap-2">
            <a href="/categories" className="px-3 py-2 rounded-md hover:bg-gray-50">
              หมวดหมู่
            </a>
            <a href="/deals" className="px-3 py-2 rounded-md hover:bg-gray-50">
              ดีล
            </a>
            <a href="/brands" className="px-3 py-2 rounded-md hover:bg-gray-50">
              แบรนด์
            </a>
            <a href="/support" className="px-3 py-2 rounded-md hover:bg-gray-50">
              ช่วยเหลือ
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
