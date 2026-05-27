"use client";

import { motion } from "framer-motion";

import { skills } from "@/data/skills";

import SkillCard from "@/components/ui/SkillCard";

export default function Skills() {
    return (
        <section
            id="skills"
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

                <p className="text-blue-400 mb-4">
                    SKILLS
                </p>

                <h2
                    className="
          text-5xl
          font-black
          mb-16
          "
                >
                    Tech Stack
                </h2>

                <div
                    className="
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
          "
                >

                    {skills.map((skill) => (
                        <SkillCard
                            key={skill.category}
                            {...skill}
                        />
                    ))}

                </div>

            </motion.div>

        </section>
    );
}