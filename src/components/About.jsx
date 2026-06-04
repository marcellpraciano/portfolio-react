import { motion } from "framer-motion";

function About() {
  return (
    <section id="sobre">

      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Sobre Mim
      </motion.h2>

      <motion.div
        className="education-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>
          Olá! Meu nome é Marcell Praciano Pinho, tenho 20 anos e sou estudante
          de Engenharia da Computação na Unifor. Atualmente estou cursando o
          5º semestre e também realizo formação em Data Analytics pela Digital
          College. Tenho interesse em Inteligência Artificial, Desenvolvimento
          Web, Análise de Dados e Desenvolvimento de Projetos.
        </p>
      </motion.div>

    </section>
  );
}

export default About;