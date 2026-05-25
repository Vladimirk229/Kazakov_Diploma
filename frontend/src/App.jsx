import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/header";
import ProtectedRoute from "./components/protectedRoute";
import AdminRoute from "./components/adminRoute";

import GuestHomePage from "./pages/guestHomePage";
import UserHomePage from "./pages/userHomePage";
import LoginPage from "./pages/loginPage";
import RegisterPage from "./pages/registerPage";
import AdminLoginPage from "./pages/adminLoginPage";
import AdminPage from "./pages/adminPage";
import GuestProductPage from "./pages/guestProductPage";
import UserProductPage from "./pages/userProductPage";
import CartPage from "./pages/cartPage";
import OrderConfirmationPage from "./pages/orderConfirmationPage";
import OrdersPage from "./pages/ordersPage";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<GuestHomePage />} />
        <Route path="/user-home" element={<UserHomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />

        <Route path="/products/:id" element={<GuestProductPage />} />
        <Route path="/user/products/:id" element={<UserProductPage />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders"
          element={
            <ProtectedRoute>
              <OrdersPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/order-confirmation"
          element={
            <ProtectedRoute>
              <OrderConfirmationPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;