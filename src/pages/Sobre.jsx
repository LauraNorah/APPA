import { useState } from 'react'
import gi from '../assets/gi.png'
import laura from '../assets/laura.png'
import luan from '../assets/luan.png'

function Sobre() {
    return (
        <div className=""> {/* aplica redução de ~5% a todos os elementos */}
            {/* Quadros */}
            <section className="bg-blue-300 py-14 px-8 flex justify-center">
                <div className="w-full flex gap-10 justify-center flex-wrap">
                  <div className="w-100 h-50 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-3 text-l font-medium leading-relaxed">
                      Alunos da ETEC Bento Quirino, fazemos o curso técnico de Desenvolvimento de Sistemas integrado ao ensino médio.
                  </div>

                  <div className="w-100 h-50 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-3 text-l font-medium leading-relaxed">
                       Pensando no que faríamos de projeto para o nosso TCC, surgui a ideia: um aplicativo que auxilia as pessoas com ansiedade - o APPA. 
                  </div>

                  <div className="w-100 h-50 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-3 text-l font-medium leading-relaxed">
                      Agora que chegamos na reta final, estamos aqui na Bentotec para apresentar nosso trabalho para vocês!
                  </div>
                </div>
            </section>

            {/* Nossa equipe */}
            <section className="bg-blue-200 w-full py-14 px-6 md:px-12 text-blue-800">
              <h3 className="text-2xl font-bold mb-10 text-left pl-20 md:pl-18">Nossa equipe:</h3>

              <div className="flex flex-wrap gap-8 md:gap-40 justify-center">
                {/* Giovanna Soares */}
                <div className="w-56 md:w-72 flex flex-col items-center text-center px-3">
                  <div 
                    className="w-32 h-32 md:w-40 md:h-40 bg-purple-600 rounded-full mb-4">
                    <img src={gi} alt="Giovanna Soares" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">Giovanna Soares</h4>
                  <p className="text-xl leading-relaxed max-w-md">
                    Idealizadora do APPA, foi quem teve a visão de criar um aplicativo para ajudar as pessoas a lidarem com a ansiedade e pensou nas funções que ele teria. Também criou o protótipo do nosso arduino.
                  </p>
                </div>

                {/* Laura Azevedo */}
                <div className="w-56 md:w-72 flex flex-col items-center text-center px-3">
                  <div 
                    className="w-32 h-32 md:w-40 md:h-40 bg-purple-600 rounded-full mb-4">
                    <img src={laura} alt="Laura Azevedo" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">Laura Azevedo</h4>
                  <p className="text-xl leading-relaxed max-w-md">
                    Designer UX/UI e programadora Front End. Garantiu que o APPA fosse visualmente atraente, acolhedor e fácil de usar para todos os usuários. Fez o nosso site e cuidou tanto do design web quanto mobile.
                  </p>
                </div>

                {/* Luan Sartori */}
                <div className="w-56 md:w-72 flex flex-col items-center text-center px-3">
                  <div 
                    className="w-32 h-32 md:w-40 md:h-40 bg-purple-600 rounded-full mb-4">
                    <img src={luan} alt="Luan Sartori" className="w-full h-full object-cover rounded-full" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">Luan Sartori</h4>
                  <p className="text-xl leading-relaxed max-w-md">
                    Programador Full Stack, deu vida ao APPA com suas habilidades em desenvolvimento de software. Fez o nosso aplicativo do começo ao fim e também pesquisou boa parte da psicologia e a TCC.
                  </p>
                </div>
              </div>

              {/* Linha horizontal */}
                    <hr className="border-t border-e-blue-800 opacity-50 mt-12 mb-4" />

              {/* Texto final abaixo dos perfis */}
              <div className="mt-15 max-w-4xl mx-auto px-4">
                <p className="text-l leading-relaxed text-center">
                  Estamos muito felizes por estar participando de 16 Bentotec com nosso projeto em mãos. Após longos meses com muitos afazeres finalmente chegou a hora! Aproveite a feira e vote em nós!
                </p>
              </div>
            </section>

        </div>
    )
}

export default Sobre