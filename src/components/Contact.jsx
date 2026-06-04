import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contato">

      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Contato
      </motion.h2>

      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <p>📧 marcellpracianopinho@gmail.com</p>

        <p>📱 (85) 98808-0886</p>

        <p>💼 LinkedIn</p>
      </motion.div>

    </section>
  );
}

export default Contact;