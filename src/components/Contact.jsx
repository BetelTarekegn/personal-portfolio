import { motion } from "framer-motion";
import { FaEnvelope, FaPhone, FaGithub } from "react-icons/fa";

function Contact() {

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      title: "Email",
      value: "beteltarekegn4@gmail.com",
      link: "mailto:beteltarekegn4@gmail.com"
    },

    {
      icon: <FaPhone />,
      title: "Phone",
      value: "+251 920 758 825",
      link: "tel:+251920758825"
    },

    {
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/BetelTarekegn",
      link: "https://github.com/BetelTarekegn"
    }
  ];


  return (

    <section
      id="contact"
      className="
      py-24
      bg-gradient-to-b
      from-gray-950
      to-slate-900
      text-white
      "
    >

      <div
        className="
        max-w-5xl
        mx-auto
        px-6
        flex
        flex-col
        items-center
        "
      >


        <motion.h2

          className="
          text-4xl
          font-bold
          text-cyan-400
          mb-6
          text-center
          "

          initial={{
            opacity:0,
            y:-40
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}

        >
          Contact Me
        </motion.h2>



        <motion.p

          className="
          text-gray-300
          text-lg
          text-center
          max-w-2xl
          mb-12
          "

          initial={{
            opacity:0
          }}

          whileInView={{
            opacity:1
          }}

          transition={{
            delay:0.3,
            duration:0.8
          }}

          viewport={{
            once:true
          }}

        >

          I'm open to software development opportunities,
          collaborations, and professional connections.
          Feel free to contact me.

        </motion.p>



        <motion.div

          className="
          w-full
          max-w-xl
          bg-white/5
          backdrop-blur-lg
          border
          border-cyan-400/20
          rounded-3xl
          p-8
          shadow-xl
          "

          initial={{
            opacity:0,
            y:50
          }}

          whileInView={{
            opacity:1,
            y:0
          }}

          transition={{
            duration:0.8
          }}

          viewport={{
            once:true
          }}

        >



          <div className="space-y-6">


            {
              contactInfo.map((item,index)=>(

                <motion.a

                  key={item.title}

                  href={item.link}

                  target={
                    item.title === "GitHub"
                    ? "_blank"
                    : undefined
                  }

                  rel="noopener noreferrer"

                  className="
                  flex
                  items-center
                  justify-center
                  gap-5
                  p-4
                  rounded-xl
                  bg-gray-900/70
                  hover:bg-cyan-400/10
                  transition-all
                  duration-300
                  group
                  "

                  initial={{
                    opacity:0,
                    x:-30
                  }}

                  whileInView={{
                    opacity:1,
                    x:0
                  }}

                  transition={{
                    delay:index * 0.15
                  }}

                  viewport={{
                    once:true
                  }}

                >


                  <span
                    className="
                    text-cyan-400
                    text-2xl
                    group-hover:scale-110
                    transition
                    "
                  >

                    {item.icon}

                  </span>



                  <div className="text-center">


                    <h3
                      className="
                      text-white
                      font-semibold
                      "
                    >
                      {item.title}
                    </h3>


                    <p
                      className="
                      text-gray-400
                      hover:text-cyan-400
                      "
                    >
                      {item.value}
                    </p>


                  </div>



                </motion.a>


              ))
            }


          </div>


        </motion.div>



      </div>


    </section>

  );

}


export default Contact;