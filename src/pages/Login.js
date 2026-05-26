import React, { useState } from "react";

import axios from "axios";

import { useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const response = await axios.post(
      "http://localhost:8080/api/users/login",
      formData
    );

if (
  response.data === "ADMIN"
) {

  localStorage.setItem(
    "role",
    "ADMIN"
  );

  alert("Admin Login Successful");

  navigate("/dashboard");

  window.location.reload();

} else if (
  response.data === "USER"
) {

  localStorage.setItem(
    "role",
    "USER"
  );

  alert("User Login Successful");

  navigate("/dashboard");

  window.location.reload();

} else {

  alert(response.data);
}

  } catch (error) {

    console.log(error);

    alert("Login Failed");
  }
};

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-4">

          <div className="card p-4 shadow">

            <h2 className="text-center mb-4">
              Login
            </h2>

            <form onSubmit={handleSubmit}>

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button className="btn btn-success w-100">
                Login
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;