import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import Card from "../Card";
import Input from "../Input";
import Button from "../Button";
import "./RegisterComponent.css";
import LoginComponent from "./LoginComponent";

export default function RegisterComponent() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();
  const { register } = useAuth();

  // State to track which form to show (true = register, false = login)
  const [showLogin, setShowLogin] = useState(false);

  // Function to switch to register form
  const switchToLogin = () => setShowLogin(true);

  const handleChange = (e) => {
    // element
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await register(formData);
      alert("Successfully registered! Proceed to log in.");
      switchToLogin();
    } catch (error) {
      setErrors({ message: error.message });
      alert(error.message);
    }
  };

  if (showLogin) {
    return <LoginComponent />;
  }

  return (
    <Card title="Create an Account">
      <form onSubmit={handleSubmit} className="login-form">
        <Input
          label="Username"
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
          error={errors.username}
          placeholder="Username"
          required
        />
        <Input
          label="Email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="e.g. user@example.com"
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
          placeholder="at least 8 characters"
          required
        />

        <Button type="submit" loading={loading}>
          Register
        </Button>

        <p className="auth-link">
          Already have an account?{" "}
          <Link onClick={switchToLogin}>Log in here!</Link>
        </p>
      </form>
    </Card>
  );
}
