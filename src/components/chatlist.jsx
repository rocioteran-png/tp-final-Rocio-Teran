import React, { useState } from 'react';
import './styles.css';
import { Link } from 'react-router-dom';

const contactos = [
  { name: 'Kitty', image: 'kitty.jpg', path: '/chat/kitty' },
  { name: 'Melody', image: 'melody.jpg', path: '/chat/melody' },
  { name: 'Kuromi', image: 'kuromi.jpg', path: '/chat/kuromi' },
  { name: 'Cinnamoroll', image: 'cinnamoroll.jpg', path: '/chat/cinnamoroll' },
];

const ChatList = () => {
  const [busqueda, setBusqueda] = useState('');

  const contactosFiltrados = contactos.filter(contact =>
    contact.name.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <>
      <header>
        <div className="div-header">
          <div className="div-logo-h1">
            <img
              className="logowp-class"
              src="/src/assets/whatsapp-logo.png"
              alt="logo"
            />
            <h1 className="p-whatsapp">Whatsapp</h1>
          </div>
          <div className="icons">
            <i className="class-icon bi bi-camera"></i>
            <i className="class-icon bi bi-three-dots-vertical"></i>
          </div>
        </div>
      </header>

      <section>
        <div className="hero-div">
          <h2 className="h2-chat">Chats</h2>
          <div className="search-icon-text">
            <i className="class-icon-black bi bi-search"></i>
            <input
              className="search"
              type="text"
              placeholder="Buscar chat"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
            />
          </div>

          {contactosFiltrados.map((contact) => (
            <div className="div-content-name-img" key={contact.name}>
              <Link to={contact.path}>
                <div className="info-contact">
                  <img
                    className="img-contact-size"
                    src={`/src/assets/${contact.image}`}
                    alt={contact.name}
                  />
                  <div className="name-contacts">{contact.name}</div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ChatList;