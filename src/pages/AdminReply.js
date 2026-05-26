import React, { useState } from "react";

import axios from "axios";

function AdminReply() {

  const [ticketId, setTicketId] = useState("");

  const [reply, setReply] = useState("");

  const handleReply = async (e) => {

    e.preventDefault();

    try {

      const response = await axios.put(
        `http://localhost:8080/api/tickets/${ticketId}/reply?reply=${reply}`
      );

      alert(response.data);

      setTicketId("");
      setReply("");

    } catch (error) {

      console.log(error);

      alert("Reply Failed");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Admin Reply Panel
            </h2>

            <form onSubmit={handleReply}>

              <input
                type="number"
                placeholder="Enter Ticket ID"
                className="form-control mb-3"
                value={ticketId}
                onChange={(e) => setTicketId(e.target.value)}
              />

              <textarea
                rows="5"
                placeholder="Type reply..."
                className="form-control mb-3"
                value={reply}
                onChange={(e) => setReply(e.target.value)}
              />

              <button className="btn btn-success w-100">
                Send Reply
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminReply;