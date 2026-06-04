import { motion } from "framer-motion";

function Education() {
  return (
    <motion.section
      id="formacao"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <h2>Formação Acadêmica</h2>

      <div className="education-card">
        <h3>Engenharia da Computação</h3>
        <p>Universidade de Fortaleza (Unifor)</p>
        <p>5º Semestre - Em andamento</p>

        <br />

        <h3>Data Analytics</h3>
        <p>Digital College</p>
        <p>Curso de formação em análise de dados- Em andamento</p>

        <br />

        <h3>Experiência Atual</h3>
        <p>Estagiário de Tecnologia da Informação</p>
        <p>Suporte, configuração de sistemas e apoio ao desenvolvimento.</p>
      </div>
    </motion.section>
  );
}

export default Education;