import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Login.css";

import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

const Login = () => {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();
  const { login } = useAuth();

  const handleChange = (e) => {
    // element
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(formData);
      alert("Log in successful!");
    } catch (error) {
      setErrors({ message: error.message });
    }
  };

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

        <p className="auth-link">Don't have an account? Register here!</p>
      </form>
    </Card>
  );
};

export default Login;
