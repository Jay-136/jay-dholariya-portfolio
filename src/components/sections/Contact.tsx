"use client";

import { motion } from "framer-motion";

import {
    FaGithub,
    FaLinkedin,
    FaEnvelope
} from "react-icons/fa";

export default function Contact() {
    return (
        <section
            id="contact"
            className="
      relative
      py-40
      px-6
      overflow-hidden
      "
        >

            {/* Glow */}

            <div
                className="
        blue-glow
        absolute
        bottom-0
        right-1/4
        "
            />

            <div
                className="
        relative
        z-10
        max-w-5xl
        mx-auto
        text-center
        "
            >

                <motion.div
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >

                    <p className="text-blue-400 mb-4">
                        CONTACT
                    </p>

                    <h2
                        className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            "
                    >
                        Let’s Build
                        <br />
                        Something Amazing
                    </h2>

                    <p
                        className="
            mt-10
            text-gray-400
            text-lg
            leading-8
            max-w-3xl
            mx-auto
            "
                    >
                        I’m always open to discussing
                        backend development, AI projects,
                        scalable architectures, freelance work,
                        and exciting opportunities.
                    </p>

                    {/* Contact Cards */}

                    <div
                        className="
            mt-16
            grid
            md:grid-cols-3
            gap-6
            "
                    >

                        {/* Email */}

                        <a
                            href="mailto:jaydholariya71@gmail.com"
                            className="
              glass
              rounded-3xl
              p-8
              hover:border-blue-500
              transition
              group
              "
                        >

                            <FaEnvelope
                                size={28}
                                className="
                mx-auto
                mb-5
                group-hover:text-blue-400
                transition
                "
                            />

                            <h3 className="text-2xl font-bold mb-2">
                                Email
                            </h3>

                            <p className="text-gray-400">
                                jaydholariya71@gmail.com
                            </p>

                        </a>

                        {/* GitHub */}

                        <a
                            href="https://github.com/Jay-136"
                            target="_blank"
                            className="
              glass
              rounded-3xl
              p-8
              hover:border-blue-500
              transition
              group
              "
                        >

                            <FaGithub
                                size={28}
                                className="
                mx-auto
                mb-5
                group-hover:text-blue-400
                transition
                "
                            />

                            <h3 className="text-2xl font-bold mb-2">
                                GitHub
                            </h3>

                            <p className="text-gray-400">
                                github.com/Jay-136
                            </p>

                        </a>

                        {/* LinkedIn */}

                        <a
                            href="https://www.linkedin.com/in/jay-dholariya-3b6b36265"
                            target="_blank"
                            className="
              glass
              rounded-3xl
              p-8
              hover:border-blue-500
              transition
              group
              "
                        >

                            <FaLinkedin
                                size={28}
                                className="
                mx-auto
                mb-5
                group-hover:text-blue-400
                transition
                "
                            />

                            <h3 className="text-2xl font-bold mb-2">
                                LinkedIn
                            </h3>

                            <p className="text-gray-400">
                                Connect with me
                            </p>

                        </a>

                    </div>

                    {/* CTA Buttons */}

                    <div
                        className="
            mt-16
            flex
            flex-wrap
            justify-center
            gap-5
            "
                    >

                        <a
                            href="mailto:jaydholariya71@gmail.com"
                            className="
              px-8
              py-4
              rounded-2xl
              bg-blue-600
              hover:bg-blue-500
              transition
              font-medium
              "
                        >
                            Hire Me
                        </a>

                        <a
                            href="/resume.pdf"
                            className="
              glass
              px-8
              py-4
              rounded-2xl
              hover:border-blue-500
              transition
              "
                        >
                            Download Resume
                        </a>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}