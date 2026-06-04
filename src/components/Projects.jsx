import { motion } from "framer-motion";

const projetos = [
  {
    titulo: "Sistema de Gerenciamento de Notas Escolares",
    descricao:
      "Aplicação desenvolvida em Java para cadastro de alunos e professores, registro de notas e cálculo automático de médias."
  },
  {
    titulo: "Painel Analítico de Performance Comercial",
    descricao:
      "Dashboard desenvolvido no Power BI utilizando consultas SQL para extração, tratamento e visualização de indicadores de vendas e faturamento."
  },
  {
    titulo: "Modelagem de Dados com PostgreSQL",
    descricao:
      "Projeto de modelagem e implementação de banco de dados relacional utilizando PostgreSQL, pgAdmin e DBSchema."
  },
  {
    titulo: "Desenvolvimento de Power Bank Caseiro",
    descricao:
      "Projeto eletrônico para desenvolvimento de um power bank utilizando componentes de baixa tensão e conceitos de eletrônica."
  },
  {
    titulo: "Plataforma de Inclusão Profissional para PCDs",
    descricao:
      "Desenvolvimento de um site voltado para auxiliar pessoas com deficiência na inserção no mercado de trabalho, oferecendo informações, oportunidades e recursos de apoio à empregabilidade."
  },
  {
    titulo: "Relógio Digital",
    descricao:
      "Projeto desenvolvido inicialmente no Proteus para simulação e validação do circuito eletrônico. Posteriormente foi adaptado para um protótipo físico, permitindo o funcionamento real do relógio digital utilizando microcontrolador e componentes eletrônicos."
  }
];

function Projects() {
  return (
    <section id="projetos">
      <h2>Projetos</h2>

      <div className="projects-grid">
        {projetos.map((projeto, index) => (
          <motion.div
            key={projeto.titulo}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: index * 0.1
            }}
            whileHover={{
              scale: 1.03
            }}
          >
            <h3>{projeto.titulo}</h3>

            <p>{projeto.descricao}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;