import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="mobile-frame">
      <h2>Login</h2>
      <input type="email" placeholder="Enter email address" />
      <input type="password" placeholder="Enter password" />

      <button className="primary-btn">Login</button>

      <p className="link-text" onClick={() => navigate("/signup")}>
        Create new account
      </p>
    </div>
  );
}
