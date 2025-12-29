import { useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();

  return (
    <div className="mobile-frame">
      <h2>Sign Up</h2>
      <input type="text" placeholder="Full Name" />
      <input type="email" placeholder="Email Address" />
      <input type="password" placeholder="Password" />

      <button className="primary-btn">Create Account</button>

      <p className="link-text" onClick={() => navigate("/login")}>
        Already have an account? Login
      </p>
    </div>
  );
}
