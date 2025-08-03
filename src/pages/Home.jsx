
import React from "react";
import { useNavigate } from "react-router-dom";
import kitty from "../assets/kitty.jpg";
import melody from "../assets/melody.jpg";
import kuromi from "../assets/kuromi.jpg";
import cinnamoroll from "../assets/cinnamoroll.jpg";
import "./styles.css";

const contacts = [
  { id: "kitty", name: "Hello Kitty", image: kitty },
  { id: "melody", name: "My Melody", image: melody },
  { id: "kuromi", name: "Kuromi", image: kuromi },
  { id: "cinnamoroll", name: "Cinnamoroll", image: cinnamoroll },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h1>Sanrio Chat</h1>
      <input type="text" placeholder="Buscar contacto..." className="search-bar" />
      <div className="contact-list">
        {contacts.map((contact) => (
          <div key={contact.id} className="contact-card" onClick={() => navigate(`/chat/${contact.id}`)}>
            <img src={contact.image} alt={contact.name} />
            <p>{contact.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
