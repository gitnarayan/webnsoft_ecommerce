import { useEffect, useState } from "react";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/orders/my", {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
      .then(res => res.json())
      .then(setOrders)
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>My Orders</h2>

      {orders.length === 0 && <p>No orders found</p>}

      {orders.map(order => (
        <div key={order._id} style={{ border: "1px solid #ccc", margin: "10px 0", padding: 10 }}>
          <h4>Order ID: {order._id}</h4>

          <ul>
            {order.items.map((item, index) => (
              <li key={index}>
                {item.title} × {item.quantity}
              </li>
            ))}
          </ul>

          <p><strong>Total:</strong> ₹ {order.totalAmount}</p>

        </div>
      ))}
    </div>
  );
}
