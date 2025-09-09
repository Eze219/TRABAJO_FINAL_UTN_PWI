import React, { Children } from "react"
import ChatScreen from "./Components/Screens/ChatScreen/ChatScreen"
import { Route, Routes } from "react-router"
import { ContactScreen } from "./Components/Screens/ContactScreen/ContactScreen"


/* El componente App es el componente principal de la aplicación*/
const App = () => {

  return (
    <div>
      <Routes>
        <Route 
            path="/"
            element={< ContactScreen/>}
        />
        <Route 
        /*
        :contact_id es un parámetro de busqueda (valor pasado por la URL)
        Ponemos :contact_id para indicar que el valor es variable, es decir, puede ser:
        /contact/1/messages
        o
        /contact/2/messages
        etc...
         */
            path="/contact/:contact_id/messages"
            element={<ChatScreen/>}
        />
      </Routes>
    </div>
  )
}

export default App