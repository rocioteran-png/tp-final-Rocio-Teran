import React from 'react';
import { Link } from 'react-router-dom';
import './styles.css';
import { contacts } from './contacts';

const ContactList = () => (
  <div className="contact-list">
    <h1>Contactos</h1>
    <ul>
      {contacts.map((contact) => (
        <li key={contact.name}>
          <Link to={`/contactos/${contact.image}`}>
            <img src={`/src/assets/${contact.image}.jpg`} alt={contact.name} />
            <span>{contact.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export default ContactList;
