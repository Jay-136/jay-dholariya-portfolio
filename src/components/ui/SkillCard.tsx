"use client";

import { motion } from "framer-motion";

type Props = {
    category: string;
    items: string[];
};

export default function SkillCard({
    category,
    items
}: Props) {
    return (
        <motion.div
            whileHover={{
                y: -8,
                scale: 1.02
            }}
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
          text-2xl
          font-bold
          mb-8
          "
                >
                    {category}
                </h3>

                <div
                    className="
          flex
          flex-wrap
          gap-3
          "
                >

                    {items.map((item) => (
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
              hover:border-blue-400
              transition
              "
                        >
                            {item}
                        </span>
                    ))}

                </div>

            </div>

        </motion.div>
    );
}