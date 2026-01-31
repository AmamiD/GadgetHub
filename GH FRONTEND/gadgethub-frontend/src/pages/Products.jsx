import { useEffect, useState } from "react";
import { getProducts } from "../api/productService";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Products() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return (
    <div className="container">
      <div className="space" style={{ marginBottom: 14 }}>
        <h2 className="h1">Products</h2>
        {user?.role === "Customer" && <div className="muted">You can add items to cart and place an order.</div>}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
        {products.map((p) => (
          <div key={p.id} className="card" style={{ padding: 12 }}>
            <div onClick={() => navigate(`/productDetail/${p.id}`)} style={{ cursor: "pointer" }}>
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{ width: "100%", height: 240, objectFit: "cover", borderRadius: 10 }}
              />
            </div>

            <div style={{ marginTop: 10 }}>
              <div className="space">
                <div style={{ fontWeight: 800 }}>{p.name}</div>
                <div className="muted" style={{ fontSize: 12 }}>SKU: {p.sku}</div>
              </div>

              <div className="muted" style={{ marginTop: 8, minHeight: 38 }}>
                {p.description?.length > 70 ? p.description.substring(0, 70) + "..." : p.description}
              </div>

              <button
                className="btn"
                style={{ width: "100%", marginTop: 10 }}
                disabled={!user || user.role !== "Customer"}
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
