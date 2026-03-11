import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import "./Login.css";

import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";
import LoginComponent from "../components/auth/LoginComponent";
import RegisterComponent from "../components/auth/RegisterComponent";

const Login = () => {
  return (
    <>
      <LoginComponent />
      <RegisterComponent />
    </>
  );
};

export default Login;
