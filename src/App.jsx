import { Routes, Route, Navigate } from "react-router-dom";
import UserLayout from "./layouts/UserLayout/UserLayout";
import AdminLayout from "./layouts/AdminLayout/AdminLayout";
import SuperAdminLayout from "./layouts/SuperAdminLayout/SuperAdminLayout";
import Home from "./pages/user/Home/Home";
import Category from "./pages/admin/Category/Category";
import Product from "./pages/admin/Product/Product";
import PendingApprovals from "./pages/admin/PendingApprovals/PendingApprovals";
import Dashboard from "./pages/superadmin/Dashboard/Dashboard";
import Approvals from "./pages/superadmin/Approvals/Approvals";
import Orders from "./pages/superadmin/Orders/Orders";
import Users from "./pages/superadmin/Users/Users";
import LiveCatalog from "./pages/superadmin/LiveCatalog/LiveCatalog";
import ProtectedRoute from "./Components/ProtectedRoute/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      {/* User panel */}
      <Route path="/" element={<UserLayout />}>
        <Route index element={<Home />} />
      </Route>

      {/* Admin panel */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allow={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="category" replace />} />
        <Route path="category" element={<Category />} />
        <Route path="product" element={<Product />} />
        <Route path="approvals" element={<PendingApprovals />} />
      </Route>

      {/* Super admin panel */}
      <Route
        path="/superadmin"
        element={
          <ProtectedRoute allow={["superadmin"]}>
            <SuperAdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="approvals" element={<Approvals />} />
        <Route path="orders" element={<Orders />} />
        <Route path="users" element={<Users />} />
        <Route path="catalog" element={<LiveCatalog />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}