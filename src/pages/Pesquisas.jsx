import { useState } from 'react'

function Pesquisas() {
    return (
        <div>
            {/* Nossas Pesquisas */}
            <section className="bg-blue-300 w-full py-14 px-5 flex flex-col items-center text-center">
                <h3 className="text-2xl font-bold py-4 text-blue-800 mb-4">Nossas pesquisas:</h3>
                <div className="max-w-3xl py-4 text-blue-800">
                    <p className="text-lg text-center">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
                    <p className="mt-3 text-lg text-center">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.</p>
                </div>
            </section>

            {/* Pesquisas */}
            <section className="bg-blue-200 w-full py-11 px-4">
                <div className="w-4/5 mx-auto flex flex-col items-start gap-8 text-blue-800">
                    <div className="w-full">
                        <h4 className="text-xl font-bold mb-2 text-left">A TCC:</h4>
                        <p className="text-lg text-blue-800 text-justify leading-loose">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                    </div>

                    <div className="w-full">
                        <h4 className="text-xl font-bold mb-2 text-left">O QUE É ANSIEDADE?</h4>
                        <p className="text-lg text-blue-800 text-justify leading-loose">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                    </div>

                    <div className="w-full">
                        <h4 className="text-xl font-bold mb-2 text-left">O QUE É ANSIEDADE?</h4>
                        <p className="text-lg text-blue-800 text-justify leading-loose">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                    </div>

                    <div className="w-full">
                        <h4 className="text-xl font-bold mb-2 text-left">O QUE É ANSIEDADE?</h4>
                        <p className="text-lg text-blue-800 text-justify leading-loose">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                        </p>
                    </div>
                </div>  
            </section>
                
            {/* Quadros */}
            <section className="bg-blue-300 w-full py-12 px-6 flex justify-center">
            <div className="flex gap-10 justify-center flex-wrap">
                <div className="w-52 h-64 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-4 text-lg font-medium leading-relaxed">
                    A ansiedade pode afetar o sono, a concentração e o bem-estar emocional.
                </div>

                <div className="w-52 h-64 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-4 text-lg font-medium leading-relaxed">
                    Técnicas de respiração e meditação ajudam a reduzir os sintomas.
                </div>

                <div className="w-52 h-64 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-4 text-lg font-medium leading-relaxed">
                    A terapia cognitivo-comportamental é eficaz no tratamento da ansiedade.
                </div>

                <div className="w-52 h-64 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-4 text-lg font-medium leading-relaxed">
                    Buscar apoio profissional é essencial para lidar com crises de ansiedade.
                </div>
                <div className="w-52 h-64 bg-sky-700 rounded-4xl flex items-center justify-center text-blue-100 text-center px-4 text-lg font-medium leading-relaxed">
                    Buscar apoio profissional é essencial para lidar com crises de ansiedade.
                </div>
            </div>
            </section>

            {/* Referências bibliográficas */}
            <section className="bg-blue-200 w-full py-12 px-11 text-blue-800">
            <h3 className="text-2xl font-bold mb-6">Referências bibliográficas:</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6">
                <div>
                    <p className="text-lg leading-relaxed">
                        SILVA, Ana Beatriz Barbosa. Mentes ansiosas: o medo e a ansiedade nossos de cada dia. 2. ed. São Paulo: Principium,2017. 296 p. ISBN 978-85-250-6508-7.
                    </p>
                </div>

                <div>
                    <p className="text-lg leading-relaxed">
                        BECK, A. T.; EMERY, G. A terapia cognitiva para transtornos de ansiedade. Martins Fontes, 2005.
                    </p>
                </div>
                
                <div>
                    <p className="text-lg leading-relaxed">
                        GONÇALVES, Júlio; FERREIRA, Andriel; ALVES, Adriana Gomes. Desenvolvimento de uma tecnologia digital de apoio à terapia cognitivo-comportamental. Revista Psicologia, Diversidade e Saúde, v. 12, e4511, 2023. DOI: https://doi.org/10.17267/2317-3394rpds.2023.e4511.
                    </p>
                </div>

                <div>
                    <p className="text-lg leading-relaxed">
                        SILVA, Marlene Alves da. Terapia Cognitiva-Comportamental: da teoria à prática. Psico-USF, v. 19, n. 1, p. 141-143, abr. 2014. Disponível em: https://www.scielo.br/j/pusf/a/hKLWFtFfh6QDBTLjqRDKJdd /. Acesso em: 25 abr. 2025.
                    </p>
                </div>

                <div>
                    <p className="text-lg leading-relaxed">
                        AMERICAN PSYCHIATRIC ASSOCIATION. Manual Diagnóstico e Estatístico de Transtornos Mentais – DSM-5. Artmed, 2014.
                    </p>
                </div>

                <div>
                    <p className="text-lg leading-relaxed">
                        MOL IMPACTO; DROGASIL; DROGA RAIA. Como domar a ansiedade. São Paulo: Mol Impacto, 2023.
                    </p>
                </div>

                
            </div>
            </section>

        </div>
    )
}

export default Pesquisas;