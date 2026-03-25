import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";

import Card from "../Card";
import Input from "../Input";
import Button from "../Button";
import "./LoginComponent.css";
import RegisterComponent from "./RegisterComponent";

export default function LoginComponent({ onSuccess }) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();
  const { login } = useAuth();

  const [showRegister, setShowRegister] = useState(false);
  const switchToRegister = () => setShowRegister(true);

  const handleChange = (e) => {
    // element
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await login(formData);
      if (onSuccess) {
        alert("Successfully logged in!");
        onSuccess();
      }
    } catch (error) {
      setErrors({ message: error.message });
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (showRegister) {
    return <RegisterComponent />;
  }

  return (
    <Card title="Welcome Back!">
      <form onSubmit={handleSubmit} className="login-form">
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
          Log In
        </Button>

        <p className="auth-link">
          Don't have an account?{" "}
          <Link onClick={switchToRegister}>Register here!</Link>
        </p>
      </form>
    </Card>
  );
}
