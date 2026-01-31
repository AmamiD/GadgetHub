import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/products";
import ProductDetail from "./pages/ProductDetail";
import CartPage from "./pages/CartPage";
import OrderTracking from "./pages/OrderTracking";

import AdminDashboard from "./pages/admin/AdminDashboard";
import PendingOrders from "./pages/admin/PendingOrders";
import OrderQuotations from "./pages/admin/OrderQuotations";
import ConfirmedOrders from "./pages/admin/ConfirmedOrders";
import QuotationLookup from "./pages/admin/QuotationLookup";

import DistributorDashboard from "./pages/distributor/DistributorDashboard";
import QuotationRequests from "./pages/distributor/QuotationRequests";
import SubmitQuotation from "./pages/distributor/SubmitQuotation";
import OrderStatus from "./pages/distributor/OrderStatus";
import ConfirmOrder from "./pages/distributor/ConfirmOrders";
import Footer from "./components/Footer";

//  ADDED
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";


export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
       <Route path="/" element={<Navigate to="/home" replace />} />


        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/products" element={<Products />} />
        <Route path="/productDetail/:id" element={<ProductDetail />} />

        {/* ADDED */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="/orders/track" element={<OrderTracking />} />

        <Route
          path="/cart"
          element={
            <ProtectedRoute roles={["Customer"]}>
              <CartPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/orders/track"
          element={
            <ProtectedRoute roles={["Customer"]}>
              <OrderTracking />
            </ProtectedRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/pending"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <PendingOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/orders/:id/quotations"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <OrderQuotations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/confirmed"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <ConfirmedOrders />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/quotation-lookup"
          element={
            <ProtectedRoute roles={["Admin"]}>
              <QuotationLookup />
            </ProtectedRoute>
          }
        />

        {/* Distributor */}
        <Route
          path="/distributor"
          element={
            <ProtectedRoute roles={["Distributor"]}>
              <DistributorDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/distributor/quotation-requests"
          element={
            <ProtectedRoute roles={["Distributor"]}>
              <QuotationRequests />
            </ProtectedRoute>
          }
        />
        <Route
          path="/distributor/quotation-requests/:orderId/submit"
          element={
            <ProtectedRoute roles={["Distributor"]}>
              <SubmitQuotation />
            </ProtectedRoute>
          }
        />
        <Route
          path="/distributor/order-status"
          element={
            <ProtectedRoute roles={["Distributor"]}>
              <OrderStatus />
            </ProtectedRoute>
          }
        />
        <Route
          path="/distributor/confirm-order"
          element={
            <ProtectedRoute roles={["Distributor"]}>
              <ConfirmOrder />
            </ProtectedRoute>
          }
        />

 <Route path="/" element={<Navigate to="/home" replace />} />

        <Route path="/home" element={<Home />} />

      </Routes>
      <Footer />
    </>
  );
}
