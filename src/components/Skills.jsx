import { motion } from "framer-motion";

const categorias = [
  {
    titulo: "Desenvolvimento",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Java"
    ]
  },
  {
    titulo: "Banco de Dados",
    skills: [
      "SQL",
      "PostgreSQL"
    ]
  },
  {
    titulo: "Dados e Automação",
    skills: [
      "Power BI",
      "Pentaho",
      "n8n"
    ]
  },
  {
    titulo: "Hardware e Sistemas Embarcados",
    skills: [
      "Proteus",
      "KiCad",
      "Eletrônica"
    ]
  },
  {
    titulo: "Ferramentas",
    skills: [
      "AutoCAD",
      "Pacote Office"
    ]
  }
];

function Skills() {
  return (
    <section id="skills">
      <h2>Conhecimentos</h2>

      <div className="skills-grid">
        {categorias.map((categoria) => (
          <motion.div
            key={categoria.titulo}
            className="skill-card"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3>{categoria.titulo}</h3>

            <ul>
              {categoria.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>

          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;