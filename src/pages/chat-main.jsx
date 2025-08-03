import React from 'react';
import './styles.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'remixicon/fonts/remixicon.css';

const ChatApp = () => {
  return (
    <div>
      <header>
        <div className="div-header">
          <div className="div-content-name-img">
            <div className="info-contact">
              <a href="../contactos/index.html">
                <i className="bi bi-arrow-left-short icon_arrow"></i>
              </a>
              <img
                className="img-contact-style"
                src="../contactos/contacts-icon/kitty.jpg"
                alt="Kitty"
              />
              <div className="name-contacts">Kitty</div>
            </div>
          </div>
          <div className="icons">
            <i className="class-icon bi bi-camera"></i>
            <i className="class-icon bi bi-three-dots-vertical"></i>
          </div>
        </div>
      </header>

      <main>
        <div className="chat-area-div">
          <div className="chat-bubble">
            <p className="p-bubble">Hola, ¿como estas?</p>
            <span className="time_message">18:26</span>
          </div>
          <div className="chat-bubble left">
            <p className="p-bubble">
              Me gustaría invitarte a mi fiesta de cumpleaños este domingo
            </p>
            <span className="time_message">18:27</span>
          </div>
          <div className="chat-bubble right">
            <p className="p-bubble">¡Claro que sí! Me encantaría ir 🎉</p>
            <span className="time_message">18:29</span>
          </div>
        </div>

        <div className="message-bar">
          <button className="emoji-bar button-bar">
            <i className="bi bi-emoji-smile icon-button-bar"></i>
          </button>
          <button className="paperclip-bar button-bar">
            <i className="bi bi-paperclip icon-button-bar"></i>
          </button>
          <input
            type="text"
            className="text-message-bar"
            placeholder="Escribe un mensaje"
          />
          <button className="send-message-bar button-bar">
            <i className="ri ri-send-plane-2-line icon-button-bar"></i>
          </button>
        </div>
      </main>
    </div>
  );
};

export default ChatApp;
