import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";


function Projects() {


    const githubLink = "https://github.com/BetelTarekegn";


    const projects = [

        {
            title: "Gamified Tradition and Learning App",
            tech: "Web Application | Database Management",
            description:
                "Built a gamified learning platform for the Gamo Zone Cultural and Tourism Office, integrating interactive learning modules, quizzes, achievement tracking, and cultural storytelling to promote indigenous language learning and preserve cultural heritage.",
            link: githubLink
        },


        {
            title: "E-Commerce Management System",
            tech: "MERN Stack | Chapa Payment Gateway",
            description:
                "Built a full-stack e-commerce platform with authentication, product management, shopping cart functionality, order processing, and secure online payment integration.",
            link: githubLink
        },


        {
            title: "Task Management System",
            tech: "React.js | Node.js | Express.js | MongoDB",
            description:
                "Developed a task management platform with user authentication, task tracking, and role-based access control to improve productivity and workflow management.",
            link: githubLink
        },


        {
            title: "Clinic Management System",
            tech: "C# | SQL Server",
            description:
                "Created a desktop-based clinic management application for handling patient records, appointments, billing, and healthcare data management.",
            link: githubLink
        },


        {
            title: "Python Game Application",
            tech: "Python | Object-Oriented Programming",
            description:
                "Designed and developed an interactive Python game application implementing game logic, user interaction, and graphical interface components.",
            link: githubLink
        }

    ];



    return (

        <section
            id="projects"
            className="
            py-24
            bg-gray-950
            text-white
            "
        >


            <div
                className="
                max-w-6xl
                mx-auto
                px-6
                "
            >


                <motion.h2

                    className="
                    text-4xl
                    font-bold
                    mb-14
                    text-cyan-400
                    text-left
                    "

                    initial={{
                        opacity: 0,
                        x: -40
                    }}

                    whileInView={{
                        opacity: 1,
                        x: 0
                    }}

                    transition={{
                        duration: 0.8
                    }}

                    viewport={{
                        once: true
                    }}

                >
                    Featured Projects
                </motion.h2>




                <div
                    className="
                    grid
                    md:grid-cols-2
                    lg:grid-cols-3
                    gap-8
                    "
                >



                    {
                        projects.map((project, index) => (


                            <motion.div

                                key={project.title}


                                className="
                            bg-gray-900
                            p-7
                            rounded-2xl
                            border
                            border-gray-800
                            hover:border-cyan-400
                            transition-all
                            duration-300
                            flex
                            flex-col
                            min-h-[380px]
                            "

                                initial={{
                                    opacity: 0,
                                    y: 50
                                }}

                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}

                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15
                                }}

                                viewport={{
                                    once: true
                                }}

                            >



                                <h3
                                    className="
                                text-xl
                                font-bold
                                mb-3
                                text-white
                                "
                                >
                                    {project.title}
                                </h3>




                                <p
                                    className="
                                text-cyan-400
                                font-medium
                                mb-4
                                "
                                >
                                    {project.tech}
                                </p>




                                <p
                                    className="
                                text-gray-300
                                leading-7
                                flex-grow
                                "
                                >
                                    {project.description}
                                </p>




                                <a

                                    href={project.link}

                                    target="_blank"

                                    rel="noopener noreferrer"

                                    aria-label={`View ${project.title} on GitHub`}


                                    className="
                                mt-6
                                mx-auto
                                inline-flex
                                items-center
                                justify-center
                                gap-2
                                bg-cyan-400
                                text-black
                                font-semibold
                                px-6
                                py-3
                                rounded-lg
                                hover:bg-cyan-300
                                hover:scale-105
                                transition
                                "

                                >

                                    <FaGithub />

                                    View GitHub

                                </a>



                            </motion.div>


                        ))
                    }


                </div>


            </div>


        </section>

    );

}


export default Projects;