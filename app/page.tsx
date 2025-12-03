"use client";

import Image from "next/image";
import { motion } from "framer-motion";


export default function Home() {
  return (
     <main className="min-h-screen bg-gray-50 text-gray-900">
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-white relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Image
            src="/hero-bg.jpg"
            alt="Engenharia"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover opacity-40"
          />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Engenharia Moderna e Soluções Inteligentes
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-base md:text-lg max-w-2xl mb-8 text-gray-600"
        >
          Desenvolvimento de projetos estruturais, cálculos técnicos e consultoria especializada com eficiência e precisão.
        </motion.p>

        <motion.a
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          href="#contato"
          className="px-6 py-3 rounded-2xl text-lg font-semibold bg-blue-600 text-white shadow hover:bg-blue-700 transition"
        >
          Solicitar Orçamento
        </motion.a>
      </section>

      <section className="py-24 px-6 bg-gray-100" id="servicos">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Serviços</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { title: "Projetos Estruturais", desc: "Cálculo e dimensionamento de estruturas metálicas e de concreto." },
            { title: "Consultoria Técnica", desc: "Acompanhamento profissional para execução e planejamento de obras." },
            { title: "Laudos e Vistorias", desc: "Emissão de laudos, inspeções e relatórios técnicos completos." },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow text-center"
            >
              <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto" id="portfolio">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Projetos Recentes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            {
              name: "Edifício Residencial Aurora",
              description: "Desenvolvimento completo do projeto estrutural de um edifício residencial de alto padrão composto por duas torres. O projeto utilizou pilares, vigas e lajes maciças em concreto armado, com modelagem 3D no TQS e análise de cargas verticais e horizontais. Foi adotado um sistema de contraventamento para garantir conforto e segurança frente a ações do vento."
            },
            {
              name: "Ponte Metálica Rio do Sol",
              description: "Projeto de dimensionamento e verificação estrutural de uma ponte metálica com tabuleiro para tráfego leve. Foram analisados esforços de flexão, torção e fadiga em perfis soldados, além da modelagem dos encontros e aparelhos de apoio. A ponte recebeu pavimentação sobre laje mista aço-concreto."
            },
            {
              name: "Galpão Logístico Nova Era",
              description: "Projeto estrutural de um galpão pré-moldado para uso logístico, contemplando pórticos de concreto protendido, vãos de 30 metros e cobertura metálica. A fundação foi dimensionada com estacas hélice contínua devido ao solo com baixa capacidade de carga."
            }
          ].map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              viewport={{ once: true }}
              className="bg-white shadow rounded-2xl overflow-hidden"
            >
              <div className="h-40 bg-gray-300" />
              <div className="p-6">
                <h3 className="font-bold text-xl mb-2">{p.name}</h3>
                <p className="text-gray-600 text-sm">{p.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 bg-gray-100" id="depoimentos">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">Depoimentos</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {[
            "Excelente profissional, atencioso e muito técnico.",
            "Projeto entregue rápido e com muita precisão técnica.",
          ].map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i === 0 ? -60 : 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-2xl shadow"
            >
              <p className="text-gray-700 text-lg">“{d}”</p>
              <p className="mt-4 font-semibold text-gray-900">Cliente {i + 1}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-5xl mx-auto text-center" id="sobre">
        <h2 className="text-3xl md:text-4xl font-bold mb-8">Sobre Mim</h2>
        <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto">
          Sou engenheiro especializado em soluções estruturais e consultoria técnica. Tenho experiência em projetos modernos, eficientes e totalmente alinhados às normas vigentes. Esta landing page demonstra minhas habilidades em apresentar informações de forma clara e profissional.
        </p>
      </section>

      <section className="py-24 px-6 bg-gray-900 text-white text-center" id="contato">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Entre em Contato</h2>
        <p className="text-gray-300 mb-8">Envie sua demanda técnica ou solicite um orçamento.</p>
        <a
          href="mailto:seuemail@exemplo.com"
          className="px-8 py-3 bg-blue-600 hover:bg-blue-700 transition rounded-2xl text-lg font-semibold"
        >
          Enviar Email
        </a>
      </section>

      <footer className="py-8 text-center text-gray-600 text-sm bg-gray-200">
        © {new Date().getFullYear()} Engenheiro - Todos os direitos reservados. <span className="text-blue-400 font-bold cursor-pointer">Caio Desenvolvedor</span>
      </footer>
    </main>
  );
}
