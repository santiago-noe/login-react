import Form from "./componentes/Form/Form"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Login from "./componentes/Login/Login"
import Welcome from "./componentes/Welcome/Welcome"



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/login" element={<Login />} />
        <Route path="/welcome" element={<Welcome />} />

      </Routes>
    </Router>
  )
}

export default App

        
   
