import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import telaajudo from '../assets/telaajudo.jpg'
import telahome from '../assets/telahome.jpg'
import telainicio from '../assets/telainicio.jpg'
import teladiario from '../assets/teladiario.jpg'

function Inicio() {
  const alerta = () => { alert('Download iniciado! Obrigado por usar o APPA 💙') }
  const contato = () => { alert('Entre em contato com nossa equipe pelo número de telefone: (19)98925-3876, ou pelo E-mail: appa.projeto.tcc@gmail.com 💙') }
  const [expandedItem, setExpandedItem] = useState(null)
  const toggleItem = (index) => {
    setExpandedItem(expandedItem === index ? null : index)
  }

  const saibaMaisItems = [
    {
      title: 'O que é o APPA?',
      content: 'Texto explicativo sobre o que é o APPA.'
    },
    {
      title: 'Nosso objetivo',
      content: 'O transtorno de ansiedade tem afetado um número crescente de pessoas, tanto no Brasil quanto no mundo, segundo dados da OMS (Organização Mundial da Saúde), impactando a qualidade de vida dessas pessoas. Entretanto, nem todos possuem acesso ao acompanhamento profissional imediato. Diante disso, foi desenvolvido o APPA – Aplicativo Para Pessoas com Ansiedade, uma ferramenta acessível baseada em técnicas da Terapia Cognitivo-Comportamental (TCC). O aplicativo oferece recursos como exercícios de respiração e meditação, auxiliando o usuário a lidar com os efeitos da ansiedade no cotidiano. Ressalta-se que o APPA não substitui o acompanhamento com um profissional capacitado, funcionando como suporte complementar para promover maior autonomia e bem-estar.'
    },
    {
      title: 'Resultados esperados',
      content: 'Espera-se que, com o uso do aplicativo, os usuários que sofrem com ansiedade sejam beneficiados no seu cotidiano, utilizando as ferramentas presentes no aplicativo, e conseguindo assim, lidar melhor com os efeitos e consequências do transtorno, de forma facilitada e prática, para que se sintam mais calmos e menos ansiosos, melhorando sua qualidade de vida.'
    }
  ]

  
  return (
    <div className="Inicio flex flex-col items-center bg-purple-300 min-h-screen text-gray-800 font-sans">
      
      {/* APPA e Banner */}
      <section className="appa bg-blue-300 w-full py-12 px-12">
        <div className="flex flex-col lg:flex-row items-center justify-center-safe gap-6 px-25">   
          <div className="flex-1 text-left px-15 md:px-10 justify-center">
            <h2 className="text-5xl font-bold text-sky-700 mb- leading-tight py-8">
              APPA - seu aplicativo para lidar com a ansiedade.
            </h2>
            <p className="text-xl text-sky-700 leading-relaxed max-w-5xl">
              O APPA é um aplicativo para te auxiliar a lidar com a ansiedade durante seu dia a dia. Ele não substitui um profissional capacitado, mas oferece técnicas de apoio para garantir seu bem-estar mental.
            </p>
          </div>

          <div className="justify-center px-30">
            <Swiper
              slidesPerView={1}
              pagination={{ clickable: true }}
              navigation={true}
              scrollbar={{ draggable: true }}
              className="w-[170px] h-[340px] rounded-x3 shadow-x2">
              {[telainicio, telahome, telaajudo, teladiario].map((img, index) => (
                <SwiperSlide key={index}>
                  <img src={img} alt={`img ${index + 1}`} className="w-full h-full object-cover rounded-x3" />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      {/* Experimente agora */}
      <section className="bg-blue-200 w-full py-8 flex items-center justify-center px-10">
        <div className="w-4/5 max-w-7xl flex flex-col lg:flex-row items-center justify-center gap-2 text-center px-6 transform -translate-x-4 md:-translate-x-8">
          <div className="flex-1 flex flex-col items-center justify-center px-4">
            <h3 className="text-2xl font-bold mb-6 text-blue-800 py-3">Experimente Agora!</h3>
            <button 
              onClick={alerta}
              className="bg-emerald-100 px-9 py-4 rounded-xl text-cyan-600 text-lg font-semibold hover:bg-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-400">
              Baixar Agora
            </button>
          </div>

          <div className="flex-1 md:flex-2 flex flex-col items-center justify-center px-4">
            <p className="text-xl leading-relaxed mb-4 text-blue-800 max-w-2xl py-2">
              Baixe agora o nosso aplicativo e junte-se a nós para lidar com a ansiedade. O cuidado com a saúde mental está a apenas um clique de distância!
            </p>
            <button
              onClick={contato} 
              className="bg-blue-800 px-9 py-4 rounded-xl text-blue-200 text-lg font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400">
              Contato
            </button>
          </div>
        </div>
      </section>

      {/* Saiba Mais */}
      <section className="bg-blue-300 w-full py-8 px-6 flex justify-center">
        <div className="max-w-4xl w-full py-5">
          <h3 className="text-2xl font-bold mb-6 text-center text-blue-800">Talvez você queira saber mais:</h3>

          <div className="flex flex-col gap-3">
            {saibaMaisItems.map((item, index) => (
              <div key={index} className="border-b border-blue-500 pb-2">
                <div
                  className="flex justify-between items-center cursor-pointer py-2"
                  onClick={() => toggleItem(index)}>
                  <h4 className="text-xl font-semibold text-blue-800">{item.title}</h4>
                  <span className="text-3xl font-bold text-blue-800">
                    {expandedItem === index ? '−' : '+'}
                  </span>
                </div>
                {expandedItem === index && (
                  <p className="mt-2 text-lg text-blue-800 leading-relaxed">
                    {item.content}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Dados */}
      <section className="bg-blue-200 w-full py-10 px-8">
        <div className="w-4/5 mx-auto flex flex-col items-center justify-items-center">

          <h3 className="text-2xl font-bold self-start mb-8 text-blue-800">Dados:</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-18 gap-y-13 text-blue-800 text-xl font-semibold leading-relaxed  text-justify w-full">
            <div>
              328 milhões de pessoas no mundo, ou 4% da população global, têm transtorno de ansiedade, mas apenas 1 em cada 4 pessoas afetadas recebe tratamento.
            </div>

            <div>
              11,5 bilhões de dólares foi o valor movimentado no mercado global de tratamentos dos transtornos de ansiedade em 2024 – cifra que deve chegar a 15,9 bilhões em 2032.
            </div>

            <div>
              26,8% da população, 56 milhões de brasileiros, sofrem de transtorno de ansiedade.
            </div>

            <div>
              Mulheres e jovens de 18 a 24 anos são os mais afetados.
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Inicio