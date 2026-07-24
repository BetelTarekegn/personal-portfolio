import { motion } from "framer-motion";

function Experience() {

  return (
    <section
      id="experience"
      className="py-24 bg-gray-950 text-white"
    >

      <div className="max-w-5xl mx-auto px-6">


        <motion.h2
          className="
          text-4xl
          font-bold
          mb-14
          text-cyan-400
          text-left
          "
          initial={{
            opacity:0,
            x:-40
          }}
          whileInView={{
            opacity:1,
            x:0
          }}
          transition={{
            duration:0.8
          }}
          viewport={{
            once:true
          }}
        >
        Experience
        </motion.h2>



        <motion.div

          className="
          flex
          justify-center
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


          <div
            className="
            w-full
            max-w-4xl
            bg-gray-900
            border
            border-gray-800
            rounded-2xl
            p-8
            hover:border-cyan-400
            transition-all
            duration-300
            "
          >


            <h3
              className="
              text-2xl
              font-bold
              text-cyan-400
              text-left
              "
            >
              Software Development Intern
            </h3>

<br></br>

            <h4
              className="
              text-xl
              font-semibold
              text-white
              mt-2
              text-left
              "
            >
              Amhara Bank PLC
            </h4>

<br></br>

            <p
              className="
              text-gray-400
              mt-2
              text-left
              "
            >
              Software Development Internship
            </p>




            <p
              className="
              mt-6
              text-gray-300
              text-lg
              leading-8
              text-left
              "
            >
              Contributed to real-world software development projects by
              designing and implementing scalable applications. Gained
              practical experience in full-stack development, API integration,
              database management, and software engineering practices.
            </p>



            <ul
              className="
              mt-6
              space-y-3
              text-gray-300
              text-left
              "
            >

              <li className="flex gap-3">
                <span className="text-cyan-400">
                  ▹
                </span>
                Developed frontend and backend application features.
              </li>


              <li className="flex gap-3">
                <span className="text-cyan-400">
                  ▹
                </span>
                Built and integrated RESTful APIs for web applications.
              </li>


              <li className="flex gap-3">
                <span className="text-cyan-400">
                  ▹
                </span>
                Worked with databases, data management, and optimization.
              </li>


              <li className="flex gap-3">
                <span className="text-cyan-400">
                  ▹
                </span>
                Applied secure and scalable software development practices.
              </li>


            </ul>


          </div>


        </motion.div>


      </div>


    </section>
  );
}

export default Experience;