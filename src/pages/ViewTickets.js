import React, { useEffect, useState } from "react";

import axios from "axios";

function ViewTickets() {

  const [tickets, setTickets] = useState([]);

  useEffect(() => {

    fetchTickets();

  }, []);

  const fetchTickets = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/api/tickets"
      );

      setTickets(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="container mt-5">

      <h2 className="text-center mb-4">
        All Tickets
      </h2>

      <div className="row">

        {tickets.map((ticket) => (

          <div
            className="col-md-4 mb-4"
            key={ticket.id}
          >

            <div className="card shadow p-3">

              <h5>
                Ticket ID: {ticket.id}
              </h5>

              <p>
                <b>Issue:</b> {ticket.issue}
              </p>

              <p>
                <b>Status:</b> {ticket.status}
              </p>

              <p>
                <b>Admin Reply:</b>
                {" "}
                {ticket.adminReply || "Waiting for reply"}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default ViewTickets;