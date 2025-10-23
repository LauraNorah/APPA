import { Link } from 'react-router-dom'

function Navbar() { 
  const alerta = () => { alert('Download iniciado! Obrigado por usar o APPA 💙') }

  return ( 
    <header className="bg-sky-700 text-blue-200 py-5 px-5 md:py-3 md:px-7 flex flex-col md:flex-row justify-between items-center shadow-md">
      {/* Logo / Título */}
      <h1 className="text-xl md:text-2xl font-bold mb-3 md:mb-0">APPA</h1>

      {/* Navegação */}
      <nav className="flex flex-col md:flex-row items-center space-y-1 md:space-y-0 md:space-x-5 text-blue-200 font-semibold text-sm md:text-base">
        <Link to="/inicio" className="hover:underline px-2">Início</Link>
        <Link to="/pesquisas" className="hover:underline px-2">Pesquisas</Link>
        <Link to="/sobre" className="hover:underline px-2">Sobre nós</Link>
      </nav>

      {/* Botão de Baixar */}
      <button
        onClick={alerta}
        className="bg-emerald-100 text-cyan-600 px-3 py-1.5 md:px-5 md:py-2 rounded-full font-semibold hover:bg-emerald-200 transition mt-3 md:mt-0 text-sm md:text-base">
        Baixar
      </button>
    </header>
  )
}

export default Navbar