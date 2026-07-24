import { motion } from "framer-motion";

function Skills() {

  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        "React.js",
        "JavaScript (ES6+)",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "Bootstrap"
      ]
    },

    {
      title: "Backend Technologies",
      skills: [
        "Node.js",
        "Express.js",
        "RESTful APIs",
        "MongoDB",
        "MySQL",
        "Database Design"
      ]
    },

    {
      title: "Programming Languages",
      skills: [
        "Python",
        "Java",
        "C++",
        "C#"
      ]
    },

    {
      title: "Development Tools",
      skills: [
        "Git & GitHub",
        "Postman",
        "VS Code",
        "API Testing",
        "Version Control"
      ]
    }
  ];


  return (
    <section 
      id="skills"
      className="py-24 bg-gray-950 text-white"
    >

      <div className="max-w-6xl mx-auto px-6">


        <motion.h2

          className="
          text-4xl
          font-bold
          mb-12
          text-cyan-400
          text-left
          "

          initial={{
            opacity:0,
            x:-50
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
          Technical Skills
        </motion.h2>



        <div 
          className="
          grid
          md:grid-cols-2
          gap-8
          "
        >


          {
            skillCategories.map((category,index)=>(

              <motion.div

                key={category.title}

                className="
                p-7
                bg-gray-900
                rounded-2xl
                border
                border-gray-800
                hover:border-cyan-400
                transition-all
                duration-300
                "

                initial={{
                  opacity:0,
                  y:40
                }}

                whileInView={{
                  opacity:1,
                  y:0
                }}

                transition={{
                  duration:0.6,
                  delay:index * 0.15
                }}

                viewport={{
                  once:true
                }}

              >


                <h3

                  className="
                  text-xl
                  font-semibold
                  mb-6
                  text-white
                  "

                >

                  {category.title}

                </h3>



                <ul
                  className="
                  space-y-3
                  "
                >

                  {
                    category.skills.map((skill)=>(

                      <li

                        key={skill}

                        className="
                        flex
                        items-center
                        gap-3
                        text-gray-300
                        "

                      >

                        <span
                          className="
                          w-2
                          h-2
                          rounded-full
                          bg-cyan-400
                          "
                        ></span>

                        {skill}

                      </li>

                    ))
                  }


                </ul>


              </motion.div>

            ))
          }


        </div>


      </div>


    </section>
  );
}


export default Skills;