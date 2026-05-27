"use client";

import { motion } from "framer-motion";

const education = [
    {
        degree: "Bachelor of Engineering in Computer Engineering",

        institute: "Sardar Vallabhbhai Patel Institute of Technology, Vasad",

        duration: "2020 - 2024",

        description:
            "Focused on software engineering, backend development, databases, cloud computing and AI/ML technologies."
    },

    {
        degree: "Information Technology",

        institute: "Self Learning + Industry Experience",

        duration: "2020 - 2024",

        description:
            "Learning advanced backend architecture, scalable APIs, AI integrations, cloud deployment and enterprise system design."
    }
];

export default function Education() {
    return (
        <section
            id="education"
            className="
      py-32
      px-6
      max-w-7xl
      mx-auto
      "
        >

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >

                <p className="text-cyan-400 mb-4 tracking-[4px]">
                    EDUCATION
                </p>

                <h2
                    className="
          text-5xl
          md:text-6xl
          font-black
          mb-16
          "
                >
                    Learning Journey
                </h2>

                <div className="grid md:grid-cols-2 gap-8">

                    {education.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="
              glass
              rounded-3xl
              p-10
              "
                        >

                            <p className="text-blue-400 mb-4">
                                {item.duration}
                            </p>

                            <h3
                                className="
                text-3xl
                font-bold
                mb-3
                "
                            >
                                {item.degree}
                            </h3>

                            <h4
                                className="
                text-xl
                text-gray-400
                mb-6
                "
                            >
                                {item.institute}
                            </h4>

                            <p
                                className="
                text-gray-300
                leading-8
                "
                            >
                                {item.description}
                            </p>

                        </motion.div>
                    ))}

                </div>

            </motion.div>

        </section>
    );
}