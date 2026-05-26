import React, { useState } from "react";

import axios from "axios";

function CreateTicket() {

  const [issue, setIssue] = useState("");

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:8080/api/tickets",
        {
          issue: issue
        }
      );

      alert(response.data);

      setIssue("");

    } catch (error) {

      console.log(error);

      alert("Ticket Creation Failed");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Create Support Ticket
            </h2>

            <form onSubmit={handleSubmit}>

              <textarea
                className="form-control mb-3"
                rows="5"
                placeholder="Describe your issue..."
                value={issue}
                onChange={(e) => setIssue(e.target.value)}
              />

              <button className="btn btn-primary w-100">
                Submit Ticket
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default CreateTicket;