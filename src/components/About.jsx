import { motion } from "framer-motion";

function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gray-900 text-white"
    >
      <div className="max-w-5xl mx-auto px-5">

        <motion.h2
          className="text-4xl font-bold mb-10 text-cyan-400"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          About Me
        </motion.h2>

        <motion.div
          className="max-w-4xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
        >
          <p
            className="
              text-gray-300
              text-lg
              leading-9
              text-left
            "
          >
            I am <strong className="text-white">Betel Tarekegn</strong>, a Software Engineering graduate from <strong className="text-cyan-400">Arba Minch University</strong> with a passion for building innovative software solutions. During my Software Development Internship at <strong className="text-cyan-400">Amhara Bank PLC</strong>, I contributed to the development of a MERN Stack e-commerce application by implementing secure authentication, RESTful APIs, database integration, and the <strong className="text-white">Chapa Payment Gateway</strong>. I have also developed web, desktop, and mobile applications using various programming languages and technologies, continuously strengthening my technical expertise and problem-solving skills while delivering scalable, reliable, and user-focused software solutions.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;