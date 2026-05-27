"use client";

import { motion } from "framer-motion";

const stats = [
    {
        number: "2+",
        label: "Years Experience"
    },
    {
        number: "20+",
        label: "Projects"
    },
    {
        number: "10+",
        label: "Technologies"
    },
    {
        number: "40%",
        label: "API Optimization"
    }
];

export default function Stats() {
    return (
        <section className="py-24 px-6">

            <div
                className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        xl:grid-cols-4
        gap-8
        "
            >

                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="
            glass
            rounded-3xl
            p-10
            text-center
            "
                    >

                        <h2 className="text-6xl font-black gradient-text">
                            {stat.number}
                        </h2>

                        <p className="text-gray-400 mt-4">
                            {stat.label}
                        </p>

                    </motion.div>
                ))}

            </div>

        </section>
    );
}