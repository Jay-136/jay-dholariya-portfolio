"use client";

import { motion } from "framer-motion";

import { experiences } from "@/data/experience";

import TimelineCard from "@/components/ui/TimelineCard";

export default function Experience() {
    return (
        <section
            id="experience"
            className="
      py-32
      px-6
      max-w-6xl
      mx-auto
      "
        >

            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
            >

                <p className="text-blue-400 mb-4">
                    EXPERIENCE
                </p>

                <h2
                    className="
          text-5xl
          font-black
          mb-20
          "
                >
                    Career Journey
                </h2>

                <div className="relative">

                    {/* Timeline Line */}

                    <div
                        className="
            absolute
            left-2
            top-0
            w-[2px]
            h-full
            bg-white/10
            "
                    />

                    <div className="space-y-16 pl-16">

                        {experiences.map((experience) => (
                            <TimelineCard
                                key={experience.company}
                                {...experience}
                            />
                        ))}

                    </div>

                </div>

            </motion.div>

        </section>
    );
}