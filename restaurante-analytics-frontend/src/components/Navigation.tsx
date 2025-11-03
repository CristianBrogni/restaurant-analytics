import { Link, useLocation } from "react-router-dom";

export function Navigation() {
  const location = useLocation();

  return (
    <header className="bg-white shadow-sm border-b w-full">
      <div className="w-full px-6 sm:px-8 lg:px-12 xl:px-16 py-6">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900">
            Dashboard de Analytics - Restaurante
          </h1>
          <nav className="flex gap-4">
            <Link
              to="/vendas"
              className={`px-8 py-4 rounded-md transition-colors text-sm text-center ${
                location.pathname === "/vendas" || location.pathname === "/"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Vendas
            </Link>
            <Link
              to="/clientes"
              className={`px-8 py-4 rounded-md transition-colors text-sm text-center ${
                location.pathname === "/clientes"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Clientes
            </Link>
            <Link
              to="/lojas"
              className={`px-8 py-4 rounded-md transition-colors text-sm text-center ${
                location.pathname === "/lojas"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Lojas
            </Link>
            <Link
              to="/produtos"
              className={`px-8 py-4 rounded-md transition-colors text-sm text-center ${
                location.pathname === "/produtos"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Produtos
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
