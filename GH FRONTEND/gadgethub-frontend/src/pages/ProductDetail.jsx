import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../api/productService";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { addToCart } = useCart();
  const { user } = useAuth();

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getProductById(id);
      setProduct(data);
    } catch (e) {
      // IMPORTANT: show why it failed (401/404/CORS etc.)
      const msg =
        e?.response?.data?.message ||
        e?.response?.data ||
        e?.message ||
        "Failed to load product";

      setError(String(msg));
      console.error("getProductById failed:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div className="container" style={{ padding: 20 }}>
        <div className="card" style={{ maxWidth: 900, margin: "20px auto" }}>
          <h3 className="h1">Loading product...</h3>
          <div className="muted">Please wait.</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container" style={{ padding: 20 }}>
        <div className="card" style={{ maxWidth: 900, margin: "20px auto" }}>
          <h3 className="h1" style={{ color: "#dc2626" }}>Unable to load product</h3>
          <div className="muted" style={{ marginTop: 8 }}>
            {error}
          </div>

          <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
            <button className="btn" onClick={load}>Retry</button>
            <Link className="btn outline" to="/products">Back to Products</Link>
          </div>

          <div className="muted" style={{ marginTop: 12 }}>
            Open DevTools → Network → check the request status for <b>/api/products/{id}</b>.
            If it’s <b>401</b>, the backend is blocking this endpoint.
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ padding: 20 }}>
        <div className="card" style={{ maxWidth: 900, margin: "20px auto" }}>
          <h3 className="h1">Product not found</h3>
          <Link className="btn outline" to="/products">Back to Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: 20 }}>
      <div className="card" style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div className="row" style={{ gap: 18, alignItems: "flex-start" }}>
          <img
            src={product.imageUrl || "https://via.placeholder.com/420x420?text=No+Image"}
            alt={product.name}
            style={{ width: 420, height: 420, objectFit: "cover", borderRadius: 12 }}
            onError={(e) => { e.currentTarget.src = "https://via.placeholder.com/420x420?text=Image+Not+Found"; }}
          />

          <div style={{ flex: 1, minWidth: 260 }}>
            <h2 className="h1">{product.name}</h2>
            <div className="muted">SKU: {product.sku}</div>

            <p style={{ marginTop: 12, lineHeight: 1.7 }}>
              {product.description}
            </p>

            <button
              className="btn"
              disabled={!user || user.role !== "Customer"}
              onClick={() => addToCart(product)}
              style={{ marginTop: 10 }}
              title={!user ? "Please login as Customer" : user.role !== "Customer" ? "Only customers can add to cart" : ""}
            >
              Add to Cart
            </button>

            {!user && (
              <div className="muted" style={{ marginTop: 8 }}>
                Please login as a Customer to add items to cart.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
