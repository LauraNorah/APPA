import { Link } from 'react-router-dom'

function Footer() { 
    return ( 
        <footer className="w-full bg-sky-700 text-blue-200 px-[1.125rem] py-[0.45rem]"> 
        
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between"> {/* APPA logo/título à esquerda */} 

                <div className="text-[1.62rem] font-bold mb-[1.125rem] md:mb-0 md:flex-1 text-left mt-[1.125rem]">APPA</div>

                {/* Frase centralizada no meio */}
                <div className="text-[0.855rem] font-semibold mb-[0.225rem] md:mb-0 md:flex-1 text-center mt-[1.125rem]">Aprendendo a lidar com a ansiedade juntos!</div>

                {/* Navegação à direita, itens empilhados */}
                <nav className="mt-[0.675rem] md:flex-1 text-right">
                    <ul className="space-y-[0.225rem] text-[0.954rem] font-medium">
                        <li>
                            <Link to="/sobre" className="hover:underline">
                                Sobre nós
                            </Link>
                        </li>
                        <li>
                            <Link to="/contato" className="hover:underline">
                                Contato
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>

            {/* Linha horizontal */}
            <hr className="border-t border-white opacity-50 my-[0.675rem]" />

            {/* Texto centralizado abaixo da linha */}
            <div className="text-center text-[0.75rem] opacity-75 mb-[1.575rem]">@ Todos os direitos reservados.</div>
        </footer>

    ) 
}

export default Footer