import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import {
  FaHome,
  FaBoxOpen,
  FaInfoCircle,
  FaPhoneAlt,
  FaShoppingCart,
  FaSearch,
  FaUserCircle,
  FaSignOutAlt,
  FaSignInAlt,
  FaUserPlus,
  FaChevronDown,
  FaShieldAlt,
  FaTruck,
} from "react-icons/fa";
import { useState } from "react";

function Menu({ label, icon: Icon, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      style={{ position: "relative" }}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "10px 12px",
          borderRadius: 12,
          border: "1px solid rgba(15,23,42,0.10)",
          background: "rgba(255,255,255,0.55)",
          cursor: "pointer",
          fontWeight: 900,
          color: "#0f172a",
        }}
      >
        {Icon && <Icon color="#0d6efd" />}
        {label}
        <FaChevronDown size={12} color="#64748b" />
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 46,
            minWidth: 240,
            padding: 10,
            borderRadius: 14,
            border: "1px solid rgba(15,23,42,0.10)",
            background: "rgba(255,255,255,0.92)",
            backdropFilter: "blur(14px)",
            boxShadow: "0 18px 40px rgba(2,6,23,0.12)",
            display: "flex",
            flexDirection: "column",
            gap: 6,
            zIndex: 3000,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cart } = useCart();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const linkStyle = ({ isActive }) => ({
    display: "flex",
    alignItems: "center",
    gap: 8,
    padding: "10px 12px",
    borderRadius: 12,
    textDecoration: "none",
    color: isActive ? "#0d6efd" : "#0f172a",
    background: isActive ? "rgba(13, 110, 253, 0.12)" : "transparent",
    fontWeight: 900,
    transition: "all .15s ease",
    whiteSpace: "nowrap",
  });

  const dropLinkStyle = {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "10px 10px",
    borderRadius: 12,
    textDecoration: "none",
    color: "#0f172a",
    fontWeight: 900,
    border: "1px solid rgba(15,23,42,0.08)",
    background: "rgba(255,255,255,0.60)",
  };

  return (
    <div style={{ position: "sticky", top: 10, zIndex: 2000 }}>
      <nav
        style={{
          width: "min(1200px, calc(100% - 24px))",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          padding: "12px 14px",
          borderRadius: 18,
          background: "rgba(255,255,255,0.75)",
          backdropFilter: "blur(14px)",
          border: "1px solid rgba(15,23,42,0.08)",
          boxShadow: "0 10px 30px rgba(2, 6, 23, 0.10)",
        }}
      >
        {/* Brand */}
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            textDecoration: "none",
            padding: "8px 10px",
            borderRadius: 14,
            color: "#0f172a",
            fontWeight: 900,
          }}
        >
          <span
            style={{
              width: 34,
              height: 34,
              borderRadius: 12,
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(135deg, #0d6efd, #7c3aed)",
              color: "#fff",
              boxShadow: "0 10px 20px rgba(13,110,253,0.25)",
              fontWeight: 900,
            }}
          >
            G
          </span>
          <span style={{ fontSize: 16 }}>GadgetHub</span>
        </Link>

        {/* Main Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 6, overflowX: "auto" }}>
          <NavLink to="/" style={linkStyle} end>
            <FaHome /> Home
          </NavLink>

          <NavLink to="/products" style={linkStyle}>
            <FaBoxOpen /> Products
          </NavLink>

          <NavLink to="/about" style={linkStyle}>
            <FaInfoCircle /> About
          </NavLink>

          <NavLink to="/contact" style={linkStyle}>
            <FaPhoneAlt /> Contact
          </NavLink>

          {/* Customer links */}
          {user?.role === "Customer" && (
            <>
              <NavLink to="/orders/track" style={linkStyle}>
                <FaSearch /> Track Orders
              </NavLink>

              <NavLink to="/cart" style={linkStyle}>
                <FaShoppingCart /> Cart
                {cartCount > 0 && (
                  <span
                    style={{
                      marginLeft: 6,
                      background: "#ef4444",
                      color: "#fff",
                      borderRadius: 999,
                      padding: "2px 8px",
                      fontSize: 12,
                      fontWeight: 900,
                    }}
                  >
                    {cartCount}
                  </span>
                )}
              </NavLink>
            </>
          )}
        </div>

        {/* Role menus + Auth */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {!user ? (
            <>
              <NavLink to="/login" style={linkStyle}>
                <FaSignInAlt /> Login
              </NavLink>
              <NavLink to="/register" style={linkStyle}>
                <FaUserPlus /> Register
              </NavLink>
            </>
          ) : (
            <>
              {/* Admin menu */}
              {user.role === "Admin" && (
                <Menu label="Admin" icon={FaShieldAlt}>
                  <Link to="/admin" style={dropLinkStyle}>
                    <FaShieldAlt color="#0d6efd" /> Dashboard
                  </Link>
                  <Link to="/admin/pending" style={dropLinkStyle}>
                    <FaBoxOpen color="#0d6efd" /> Pending Orders
                  </Link>
                  <Link to="/admin/quotation-lookup" style={dropLinkStyle}>
                    <FaSearch color="#0d6efd" /> Quotation Lookup
                  </Link>
                  <Link to="/admin/confirmed" style={dropLinkStyle}>
                    <FaBoxOpen color="#0d6efd" /> Confirmed Orders
                  </Link>
                </Menu>
              )}

              {/* Distributor menu */}
              {user.role === "Distributor" && (
                <Menu label="Distributor" icon={FaTruck}>
                  <Link to="/distributor" style={dropLinkStyle}>
                    <FaTruck color="#0d6efd" /> Dashboard
                  </Link>
                  <Link to="/distributor/quotation-requests" style={dropLinkStyle}>
                    <FaBoxOpen color="#0d6efd" /> Quotation Requests
                  </Link>
                  <Link to="/distributor/confirm-order" style={dropLinkStyle}>
                    <FaSearch color="#0d6efd" /> Confirm (Manual)
                  </Link>
                  <Link to="/distributor/order-status" style={dropLinkStyle}>
                    <FaSearch color="#0d6efd" /> Order Status
                  </Link>
                </Menu>
              )}

              {/* User badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 10px",
                  borderRadius: 14,
                  border: "1px solid rgba(15,23,42,0.10)",
                  background: "rgba(255,255,255,0.65)",
                }}
                title={user?.email || ""}
              >
                <FaUserCircle color="#0d6efd" />
                <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                  <span style={{ fontWeight: 900, fontSize: 13, color: "#0f172a" }}>
                    {user?.name || "User"}
                  </span>
                  <span style={{ fontWeight: 800, fontSize: 12, color: "#64748b" }}>
                    {user?.role}
                  </span>
                </div>
              </div>

              <button
                onClick={logout}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 12px",
                  borderRadius: 14,
                  border: "1px solid rgba(239, 68, 68, 0.28)",
                  background: "rgba(239, 68, 68, 0.08)",
                  color: "#b91c1c",
                  cursor: "pointer",
                  fontWeight: 900,
                }}
              >
                <FaSignOutAlt /> Logout
              </button>
            </>
          )}
        </div>
      </nav>
    </div>
  );
}
