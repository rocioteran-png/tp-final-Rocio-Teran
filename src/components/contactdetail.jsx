import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { contacts } from './contacts';
import './styles.css';

const ContactDetail = () => {
  const { name } = useParams();
  const contact = contacts.find(c => c.image === name);

  if (!contact) return <div>Contacto no encontrado</div>;

  return (
    <div className="contact-detail">
      <Link to="/">← Volver</Link>
      <h2>{contact.name}</h2>
      <img src={`/src/assets/${contact.image}.jpg`} alt={contact.name} />
    </div>
  );
};

export default ContactDetail;
