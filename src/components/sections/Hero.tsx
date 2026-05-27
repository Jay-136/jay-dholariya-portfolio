"use client";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

import {
    FaGithub,
    FaLinkedin
} from "react-icons/fa";

export default function Hero() {
    return (
        <section
            className="
      relative
      min-h-screen
      flex
      items-center
      justify-center
      px-6
      grid-bg
      overflow-hidden
      "
        >

            {/* Background Glow */}

            <div
                className="
        blue-glow
        absolute
        top-20
        left-1/3
        "
            />

            <div
                className="
        relative
        z-10
        max-w-6xl
        w-full
        "
            >

                {/* Terminal Card */}

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="
          glass
          rounded-3xl
          p-8
          md:p-12
          "
                >

                    {/* Terminal Header */}

                    <div className="flex gap-3 mb-8">

                        <div className="w-3 h-3 rounded-full bg-red-500" />

                        <div className="w-3 h-3 rounded-full bg-yellow-500" />

                        <div className="w-3 h-3 rounded-full bg-green-500" />

                    </div>

                    {/* Terminal Typing */}

                    <TypeAnimation
                        sequence={[
                            "jay@portfolio:~$ python developer.py",
                            2000,
                            "jay@portfolio:~$ build_api()",
                            2000,
                            "jay@portfolio:~$ deploy_scalable_backend()",
                            2000,
                        ]}
                        wrapper="span"
                        speed={50}
                        repeat={Infinity}
                        cursor={true}
                        className="
            text-green-400
            text-sm
            md:text-base
            mb-6
            block
            font-mono
            break-words
            "
                    />

                    {/* Main Heading */}

                    <h1
                        className="
            text-5xl
            md:text-8xl
            font-black
            leading-tight
            "
                    >
                        Python Backend
                        <br />
                        Developer
                    </h1>

                    {/* Description */}

                    <p
                        className="
            mt-8
            text-gray-400
            text-lg
            leading-8
            max-w-3xl
            "
                    >
                        Building scalable APIs,
                        enterprise backend systems,
                        AI-powered applications,
                        and modern cloud architectures.
                    </p>

                    {/* Buttons */}

                    <div
                        className="
            mt-10
            flex
            flex-wrap
            gap-5
            "
                    >

                        <a
                            href="#projects"
                            className="
              px-8
              py-4
              rounded-2xl
              bg-blue-600
              hover:bg-blue-500
              transition-all
              duration-300
              font-medium
              hover:scale-105
              "
                        >
                            View Projects
                        </a>

                        <a
                            href="#contact"
                            className="
              glass
              px-8
              py-4
              rounded-2xl
              hover:border-blue-500
              transition-all
              duration-300
              hover:scale-105
              "
                        >
                            Contact Me
                        </a>

                    </div>

                    {/* Social Icons */}

                    <div
                        className="
            mt-10
            flex
            gap-5
            "
                    >

                        <a
                            href="https://github.com/Jay-136"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
              glass
              p-4
              rounded-2xl
              hover:text-blue-400
              transition-all
              duration-300
              hover:scale-110
              "
                        >
                            <FaGithub size={22} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/jay-dholariya-3b6b36265"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
              glass
              p-4
              rounded-2xl
              hover:text-blue-400
              transition-all
              duration-300
              hover:scale-110
              "
                        >
                            <FaLinkedin size={22} />
                        </a>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}