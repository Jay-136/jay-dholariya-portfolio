"use client";

import { motion } from "framer-motion";

type Props = {
    company: string;
    role: string;
    duration: string;
    description: string;
    achievements: string[];
};

export default function TimelineCard({
    company,
    role,
    duration,
    description,
    achievements
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="
      relative
      glass
      rounded-3xl
      p-8
      "
        >

            {/* Timeline Dot */}

            <div
                className="
        absolute
        -left-[46px]
        top-10
        w-5
        h-5
        rounded-full
        bg-blue-500
        shadow-[0_0_20px_rgba(59,130,246,0.8)]
        "
            />

            <p className="text-blue-400 mb-3">
                {duration}
            </p>

            <h3
                className="
        text-3xl
        font-bold
        mb-2
        "
            >
                {role}
            </h3>

            <h4
                className="
        text-xl
        text-gray-300
        mb-6
        "
            >
                {company}
            </h4>

            <p
                className="
        text-gray-400
        leading-8
        mb-8
        "
            >
                {description}
            </p>

            <div className="space-y-4">

                {achievements.map((item) => (
                    <div
                        key={item}
                        className="
            flex
            items-start
            gap-3
            "
                    >

                        <div
                            className="
              w-2
              h-2
              rounded-full
              bg-blue-400
              mt-3
              "
                        />

                        <p className="text-gray-300">
                            {item}
                        </p>

                    </div>
                ))}

            </div>

        </motion.div>
    );
}