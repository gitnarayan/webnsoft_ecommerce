import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const submit = async () => {
    if (!form.email || !form.password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Fields",
        text: "Please enter both email and password",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.status === 404 || !data.token) {
        Swal.fire({
          icon: "error",
          title: "User Not Registered",
          text: data.message || "No account found with this email",
        });
        return;
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      Swal.fire({
        icon: "success",
        title: "Logged in successfully!",
        showConfirmButton: false,
        timer: 1500,
      });

      navigate("/cart");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Something went wrong. Please try again later.",
      });
    }
  };

  const pageStyle = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6",
    padding: "16px",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "400px",
    backgroundColor: "#ffffff",
    padding: "32px",
    borderRadius: "12px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
  };

  const titleStyle = {
    fontSize: "28px",
    fontWeight: "bold",
    color: "#f97316",
    textAlign: "center",
    marginBottom: "6px",
  };

  const subtitleStyle = {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "14px",
    marginBottom: "24px",
  };

  const inputStyle = {
    width: "100%",
    padding: "12px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    backgroundColor: "#f97316",
    color: "#ffffff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  };

  const dividerStyle = {
    display: "flex",
    alignItems: "center",
    margin: "20px 0",
  };

  const lineStyle = {
    flex: 1,
    height: "1px",
    backgroundColor: "#d1d5db",
  };

  const orStyle = {
    margin: "0 10px",
    color: "#9ca3af",
    fontSize: "14px",
  };

  const socialBtnStyle = {
    padding: "8px 14px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "#ffffff",
  };

  const footerTextStyle = {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "14px",
  };

  const linkStyle = {
    color: "#f97316",
    cursor: "pointer",
    fontWeight: "500",
  };

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <div>
          <div style={titleStyle}>ShopMate</div>
          <div style={subtitleStyle}>
            Welcome back! Please login to your account.
          </div>
        </div>

        <input
          style={inputStyle}
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <input
          style={inputStyle}
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <button style={buttonStyle} onClick={submit}>
          Login
        </button>

        <div style={dividerStyle}>
          <div style={lineStyle}></div>
          <div style={orStyle}>or</div>
          <div style={lineStyle}></div>
        </div>

        <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
          <button style={socialBtnStyle}>Google</button>
          <button style={socialBtnStyle}>Facebook</button>
        </div>

        <p style={{ ...footerTextStyle, marginTop: "20px" }}>
          Don't have an account?{" "}
          <span style={linkStyle} onClick={() => navigate("/register")}>
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
