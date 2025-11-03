import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { Navigation } from "./components/Navigation";
import { SalesDashboard } from "./pages/SalesDashboard";
import { CustomersDashboard } from "./pages/CustomersDashboard";
import { StoresDashboard } from "./pages/StoresDashboard";
import { ProductsDashboard } from "./pages/ProductsDashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50 w-full overflow-x-hidden">
        <Navigation />
        <Routes>
          <Route path="/" element={<Navigate to="/vendas" replace />} />
          <Route path="/vendas" element={<SalesDashboard />} />
          <Route path="/clientes" element={<CustomersDashboard />} />
          <Route path="/lojas" element={<StoresDashboard />} />
          <Route path="/produtos" element={<ProductsDashboard />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
