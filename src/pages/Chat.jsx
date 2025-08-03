
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import kitty from "../assets/kitty.jpg";
import melody from "../assets/melody.jpg";
import kuromi from "../assets/kuromi.jpg";
import cinnamoroll from "../assets/cinnamoroll.jpg";
import "./styles.css";

const contactData = {
  kitty: { name: "Hello Kitty", image: kitty },
  melody: { name: "My Melody", image: melody },
  kuromi: { name: "Kuromi", image: kuromi },
  cinnamoroll: { name: "Cinnamoroll", image: cinnamoroll },
};

const Chat = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const contact = contactData[id];
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;
    setMessages([...messages, input]);
    setInput("");
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button className="back-button" onClick={() => navigate("/")}>←</button>
        <img src={contact.image} alt={contact.name} className="contact-image" />
        <h2>{contact.name}</h2>
      </div>
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div key={idx} className="chat-bubble">{msg}</div>
        ))}
      </div>
      <div>
        <h3 className="message-default">Hola buen dia, ¿Como estas?</h3>
      </div>
      <div className="chat-input">
        <input value={input} onKeyDown={(e) => e.key === "Enter" && sendMessage()} onChange={(e) => setInput(e.target.value)} placeholder="Escribe un mensaje..." />
        <button onClick={sendMessage}>Enviar</button>
      </div>
    </div>
  );
};

export default Chat;
