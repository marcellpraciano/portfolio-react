import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero">

      <motion.h1
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Marcell Praciano Pinho
      <div className="glow"></div>
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Estudante de Engenharia da Computação
      </motion.h2>

    </section>
  );
}

export default Hero;