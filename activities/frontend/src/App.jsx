import { useState } from "react";
import "./App.css";
import Login from "./pages/Login";

function App() {
  const [formData, setFormData] = useState();

  const handleSubmit = async (e) => {
    e.preventDefault();
    //link backend; consume endpoint
    //fetch or axios (3rd party)

    setFormData({
      [e.target.name]: e.target.value,
    });

    const message = await fetch("http://localhost:3000/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    console.log(message);
  };

  return (
    <>
      <Login />

      {/* <h1>Login Page</h1>
      <div>
        <form onSubmit={handleSubmit}>
          <label for="username">Username: </label>
          <input type="text" name="username" id="username"></input>
          <br />
          <label for="password">Password: </label>
          <input type="password" name="password id=" password></input>
          <br />
          <button type="submit">Login</button>
        </form>
      </div> */}
    </>
  );
}

export default App;
