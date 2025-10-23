import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Inicio from './pages/Inicio'
import Pesquisas from './pages/Pesquisas';
import Sobre from './pages/Sobre';

function App() {
  return (
    <div className="app">
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/inicio" element={<Inicio />} />
        <Route path="/pesquisas" element={<Pesquisas />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
      <Footer /> 
    </div>
  )
}

export default App