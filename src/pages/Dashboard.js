import React from "react";

import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();
    
  return (

    <div className="container mt-5">

      <h1 className="text-center mb-5">
        SyncSupport Dashboard
      </h1>

      <div className="row">

        <div className="col-md-4">

          <div className="card shadow p-4 text-center">

            <h3>Create Ticket</h3>

            <p>
              Raise support issues here
            </p>

            <button
              className="btn btn-primary"
              onClick={() => navigate("/create-ticket")}
             >
                Open
            </button>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow p-4 text-center">

            <h3>View Tickets</h3>

            <p>
              Check ticket status
            </p>

            <button
  className="btn btn-success"
  onClick={() => navigate("/view-tickets")}
>
  Open
</button>

          </div>

        </div>

        <div className="col-md-4">

          <div className="card shadow p-4 text-center">

            <h3>Live Chat</h3>

            <p>
              Chat with support team
            </p>

            <button
                className="btn btn-warning"
                onClick={() => navigate("/chat")}
            >
                Open
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;