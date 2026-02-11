import { useState } from "react";
import "./App.css";
import Login from "./pages/Login";
import Inventory from "./pages/Inventory";
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Inventory />
    </AuthProvider>
  );
}

export default App;
