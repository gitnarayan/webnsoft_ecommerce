import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem("cart")) || []);
  }, []);

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const pageStyle = {
    minHeight: "100vh",
    backgroundColor: "#f3f4f6",
    padding: "20px",
    display: "flex",
    justifyContent: "center",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "600px",
    backgroundColor: "#ffffff",
    padding: "24px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  };

  const titleStyle = {
    textAlign: "center",
    marginBottom: "20px",
    fontSize: "26px",
    color: "#333",
  };

  const itemStyle = {
    display: "flex",
    justifyContent: "space-between",
    padding: "12px 0",
    borderBottom: "1px solid #e5e7eb",
    fontSize: "15px",
  };

  const totalStyle = {
    textAlign: "right",
    marginTop: "20px",
    fontSize: "18px",
    fontWeight: "bold",
    color: "#111827",
  };

  const buttonStyle = {
    width: "100%",
    marginTop: "20px",
    padding: "12px",
    backgroundColor: "#f97316",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  };

  const emptyStyle = {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "16px",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <h2 style={titleStyle}>My Orders</h2>

        {cart.length === 0 ? (
          <p style={emptyStyle}>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} style={itemStyle}>
                <span>
                  {item.title} × {item.quantity}
                </span>
                <span>₹ {(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}

            <h3 style={totalStyle}>Total: ₹ {total.toFixed(2)}</h3>

            <button style={buttonStyle} onClick={() => navigate("/checkout")}>
              Checkout
            </button>
          </>
        )}
      </div>
    </div>
  );
}
