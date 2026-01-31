import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import AssignedOrders from "./AssignedOrders";
import QuotationRequests from "./QuotationRequests";

export default function DistributorDashboard() {
  const { user } = useAuth();

  return (
    <div className="gh-layout">
      {/* LEFT CONTENT */}
      <div className="gh-content">
        <div className="gh-card">
          <h2 className="gh-h1"> Distributor Dashboard</h2>
          <div className="gh-muted">
            Welcome, <b>{user?.name || "Distributor"}</b>
          </div>
        </div> 

        <div style={{ marginTop: 14 }}>
          <AssignedOrders />
        </div>

        <div style={{ marginTop: 14 }}>
          <QuotationRequests />
        </div>
      </div>

      {/* RIGHT SIDEBAR */}
      <aside className="gh-sidebar">
        <div className="gh-sidebar-card">
          <div className="gh-sidebar-title">Distributor Menu</div>
          <div className="gh-muted" style={{ marginBottom: 10 }}>
            {user?.email}
          </div>

          <nav className="gh-nav">
            <NavLink className="gh-navlink" to="/distributor">
              Dashboard
            </NavLink>
            <NavLink className="gh-navlink" to="/distributor/quotation-requests">
              Quotation Requests
            </NavLink>
            <NavLink className="gh-navlink" to="/distributor/confirm-order">
              Confirm (Manual)
            </NavLink>
            <NavLink className="gh-navlink" to="/distributor/order-status">
              Order Status
            </NavLink>
          </nav>

         
        </div>
      </aside>
    </div>
  );
}
