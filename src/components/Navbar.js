import React from "react";

import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

const role = localStorage.getItem("role");

const handleLogout = () => {

  localStorage.removeItem("role");

  alert("Logged Out Successfully");

  navigate("/login");

  window.location.reload();
};

  return (

    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

      <div className="container">

        <Link
          className="navbar-brand"
          to="/dashboard"
        >
          SyncSupport
        </Link>

        <div>

         <div>

  {
    !role ? (

      <>

        <Link
          className="btn btn-outline-light me-2"
          to="/register"
        >
          Register
        </Link>

        <Link
          className="btn btn-outline-light"
          to="/login"
        >
          Login
        </Link>

      </>

    ) : (

      <>

        <Link
          className="btn btn-outline-light me-2"
          to="/dashboard"
        >
          Dashboard
        </Link>

        <Link
          className="btn btn-outline-light me-2"
          to="/create-ticket"
        >
          Create Ticket
        </Link>

        <Link
          className="btn btn-outline-light me-2"
          to="/view-tickets"
        >
          View Tickets
        </Link>

       {
  role === "ADMIN" && (

    <Link
      className="btn btn-outline-light me-2"
      to="/admin-reply"
    >
      Admin Reply
    </Link>
  )
}

        <Link
          className="btn btn-outline-light me-2"
          to="/chat"
        >
          Live Chat
        </Link>

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </>

    )
  }

</div>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;