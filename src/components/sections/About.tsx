"use client";

import { motion } from "framer-motion";

export default function About() {
    return (
        <section
            id="about"
            className="
      relative
      py-32
      px-6
      overflow-hidden
      "
        >

            <div className="purple-glow top-0 right-0 absolute" />

            <div
                className="
        max-w-7xl
        mx-auto
        relative
        z-10
        "
            >

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                >

                    <p className="text-cyan-400 mb-4 tracking-[4px]">
                        ABOUT
                    </p>

                    <h2
                        className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            mb-16
            "
                    >
                        Building
                        <span className="gradient-text"> Modern </span>
                        Backend Systems
                    </h2>

                    <div
                        className="
            grid
            lg:grid-cols-3
            gap-8
            "
                    >

                        {/* LEFT */}

                        <div
                            className="
              glass
              rounded-3xl
              p-10
              lg:col-span-2
              "
                        >

                            <p
                                className="
                text-gray-300
                text-lg
                leading-9
                "
                            >
                                I am a Python Backend Developer with 2+ years
                                of experience building scalable enterprise APIs,
                                AI-powered applications, authentication systems,
                                payment integrations and cloud-ready architectures.
                            </p>

                            <p
                                className="
                text-gray-400
                text-lg
                leading-9
                mt-8
                "
                            >
                                My expertise includes Django, DRF, FastAPI,
                                PostgreSQL, Redis, Docker, AWS and AI integrations
                                using OpenAI + LangChain.
                            </p>

                        </div>

                        {/* RIGHT */}

                        <div
                            className="
              flex
              flex-col
              gap-8
              "
                        >

                            <div className="glass rounded-3xl p-8">
                                <h3 className="text-5xl font-black gradient-text">
                                    2+
                                </h3>
                                <p className="text-gray-400 mt-3">
                                    Years Experience
                                </p>
                            </div>

                            <div className="glass rounded-3xl p-8">
                                <h3 className="text-5xl font-black gradient-text">
                                    20+
                                </h3>
                                <p className="text-gray-400 mt-3">
                                    APIs Developed
                                </p>
                            </div>

                            <div className="glass rounded-3xl p-8">
                                <h3 className="text-5xl font-black gradient-text">
                                    40%
                                </h3>
                                <p className="text-gray-400 mt-3">
                                    Performance Optimization
                                </p>
                            </div>

                        </div>

                    </div>

                </motion.div>

            </div>

        </section>
    );
}