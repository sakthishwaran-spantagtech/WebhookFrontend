import React, { useEffect, useState } from "react";

import SockJS from "sockjs-client";

import { Client } from "@stomp/stompjs";

function LiveChat() {

  const [stompClient, setStompClient] = useState(null);

  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState([]);

  useEffect(() => {

    const socket = new SockJS("http://localhost:8080/chat");

    const client = new Client({

      webSocketFactory: () => socket,

      onConnect: () => {

        console.log("Connected");

        client.subscribe("/topic/messages", (msg) => {

          const receivedMessage = JSON.parse(msg.body);

          setMessages((prev) => [...prev, receivedMessage]);
        });
      },

      debug: (str) => {
        console.log(str);
      }
    });

    client.activate();

    setStompClient(client);

  }, []);

  const sendMessage = () => {

    if (stompClient && message) {

      stompClient.publish({

        destination: "/app/sendMessage",

        body: JSON.stringify({
          sender: "User",
          message: message
        })
      });

      setMessage("");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-6">

          <div className="card shadow">

            <div className="card-header bg-primary text-white">

              <h4>
                SyncSupport Live Chat
              </h4>

            </div>

            <div
              className="card-body"
              style={{
                height: "400px",
                overflowY: "scroll",
                backgroundColor: "#f8f9fa"
              }}
            >

              {messages.map((msg, index) => (

                <div
                  key={index}
                  className="mb-3"
                >

                  <b>{msg.sender}:</b>

                  <div
                    className="p-2 rounded"
                    style={{
                      backgroundColor: "white",
                      border: "1px solid #ddd"
                    }}
                  >
                    {msg.message}
                  </div>

                </div>
              ))}

            </div>

            <div className="card-footer d-flex">

              <input
                type="text"
                className="form-control me-2"
                placeholder="Type message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />

              <button
                className="btn btn-primary"
                onClick={sendMessage}
              >
                Send
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default LiveChat;