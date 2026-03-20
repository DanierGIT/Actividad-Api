import { BrowserRouter, Routes, Route } from 'react-router-dom'
import NavbarApp from './Navbar'
import Home from './Home'
import Tabla from './Tabla'
import Cards from './Cards'

function App() {
  return (
    <BrowserRouter>
      <NavbarApp></NavbarApp>

      <Routes>
        <Route path="/" element={<Home></Home>} />
        <Route path="/tabla" element={<Tabla></Tabla>} />
        <Route path="/cards" element={<Cards></Cards>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
