import { useState } from "react";
import { useAuth } from "../../contexts/AuthContext";

import Card from "../Card";
import Input from "../Input";
import Button from "../Button";
import "./RegisterComponent.css";

export default function RegisterComponent() {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();
  const { register } = useAuth();

  const handleChange = (e) => {
    // element
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await login(formData);
      alert("Successfully registered!");
    } catch (error) {
      setErrors({ message: error.message });
    }
  };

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

        <p className="auth-link">Already have an account? Log in here!</p>
      </form>
    </Card>
  );
}
