"use client";

import { motion } from "framer-motion";

import { projects } from "@/data/projects";

import ProjectCard from "@/components/ui/ProjectCard";

export default function Projects() {
    return (
        <section
            id="projects"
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
                    PROJECTS
                </p>

                <h2
                    className="
          text-5xl
          font-black
          mb-16
          "
                >
                    Featured Work
                </h2>

                <div
                    className="
          grid
          md:grid-cols-2
          xl:grid-cols-3
          gap-8
          "
                >

                    {projects.map((project) => (
                        <ProjectCard
                            key={project.title}
                            {...project}
                        />
                    ))}

                </div>

            </motion.div>

        </section>
    );
}