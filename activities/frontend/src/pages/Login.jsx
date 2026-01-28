import { useState } from "react";
import "./Login.css";

import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

const Login = () => {
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState();

  return (
    <Card title="Welcome Back!">
      <form className="login-form">
        <Input
          label="Email"
          type="email"
          name="email"
          error={errors.email}
          placeholder="e.g. user@example.com"
          required
        />
        <Input
          label="Password"
          type="password"
          name="password"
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
