import React, { useState } from "react";
import ContactList from "../../ContactList/ContactList";
import { getContactList } from "../../../Services/contactService";

const ContactScreen = () => {
    const contacts = getContactList();
    const [contactsState, setContactState] = useState(contacts);

  return (
    <div>
      <h1>Contact List</h1>
      <ContactList contacts={contactsState} />
    </div>
  )
}

export { ContactScreen };

/* 
V1:
hace un componente de React llamado ContactScreen, que tenga un estado con la lista de contactos, dicha lista deberá renderizarse dentro del componente, por cada contacto quiero que crees un <div></div> con la informacion del contacto, observa las propiedades de cada contacto para mostrarlas en la pantalla, necesito que dividas el enderizado de la lista en un componente aparte llamado ContactList que reciba el estado de la lista y cada ContactItem tambien será un componente aparte. */