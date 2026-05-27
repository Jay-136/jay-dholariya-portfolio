"use client";

import { motion } from "framer-motion";

import {
    FaGithub,
    FaExternalLinkAlt
} from "react-icons/fa";

type Props = {
    title: string;
    description: string;
    tech: string[];
    github: string;
    live: string;
};

export default function ProjectCard({
    title,
    description,
    tech,
    github,
    live
}: Props) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="
      glass
      rounded-3xl
      p-8
      relative
      overflow-hidden
      group
      "
        >

            {/* Glow */}

            <div
                className="
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition
        duration-500
        bg-gradient-to-br
        from-blue-500/10
        to-purple-500/10
        "
            />

            <div className="relative z-10">

                <h3
                    className="
          text-3xl
          font-bold
          mb-5
          "
                >
                    {title}
                </h3>

                <p
                    className="
          text-gray-400
          leading-8
          mb-8
          "
                >
                    {description}
                </p>

                {/* Tech Stack */}

                <div
                    className="
          flex
          flex-wrap
          gap-3
          mb-8
          "
                >

                    {tech.map((item) => (
                        <span
                            key={item}
                            className="
              px-4
              py-2
              rounded-full
              bg-white/5
              border
              border-white/10
              text-sm
              "
                        >
                            {item}
                        </span>
                    ))}

                </div>

                {/* Buttons */}

                <div className="flex gap-4">

                    <a
                        href={github}
                        target="_blank"
                        className="
            glass
            p-4
            rounded-2xl
            hover:text-blue-400
            transition
            "
                    >
                        <FaGithub />
                    </a>

                    <a
                        href={live}
                        target="_blank"
                        className="
            glass
            p-4
            rounded-2xl
            hover:text-blue-400
            transition
            "
                    >
                        <FaExternalLinkAlt />
                    </a>

                </div>

            </div>

        </motion.div>
    );
}