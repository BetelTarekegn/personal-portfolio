import { motion } from "framer-motion";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <motion.div
          className="hero-text"
          initial={{ opacity: 0, y: 70 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >

          <motion.h1
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Hi, I'm <span>Betel Tarekegn</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Software Engineer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
          >
             <p>
  Software Engineering graduate from <strong>Arba Minch University</strong> , passionate about building scalable, high-performance web applications and solving real-world problems using modern technologies. Driven to create user-centric software solutions through clean code, innovation, and continuous professional growth.
</p>
          </motion.p>

          <motion.div
            className="buttons"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <a
              href="/Betel_Tarekegn_CV.pdf"
              className="btn"
              download
            >
              Download CV
            </a>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;