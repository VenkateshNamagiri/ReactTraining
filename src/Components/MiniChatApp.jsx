import React, { useState } from "react";

const MiniChatApp = () => {
  // State for input field
  const [message, setMessage] = useState("");

  // State for storing all messages
  const [messages, setMessages] = useState([]);

  // Function to send message
  const handleSendMessage = () => {
    if (message.trim() === "") return;

    // Add new message to messages array
    setMessages([...messages, message]);

    // Clear input field
    setMessage("");
  };

  return (
    <div
      style={{
        width: "1000px",
        margin: "100px auto",
        padding: "50px",
        border: "4px solid #5d1818",
        borderRadius: "20px",
        textAlign: "center",
      }}
    >
      <h2>Mini Chat Box</h2>

      {/* Input Field */}
      <input
        type="text"
        placeholder="Type your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{
          width: "90%",
          padding: "20px",
          marginRight: "20px",
        }}
      />

      {/* Send Button */}
      <button
        onClick={handleSendMessage}
        style={{
          background: "blue",
          padding: "20px 20px",
          cursor: "pointer",
        }}
      >
        Send Message
      </button>

      {/* Display Messages */}
      <div
        style={{
          marginTop: "40px",
          textAlign: "left",
        }}
      >
        <h3>Message:</h3>

        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              background: "white",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "5px",
            }}
          >
            {msg}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MiniChatApp;