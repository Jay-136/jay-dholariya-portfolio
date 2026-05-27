"use client";

import { motion } from "framer-motion";

const links = [
    "skills",
    "experience",
    "projects",
    "contact"
];

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            className="
      fixed
      top-6
      left-1/2
      -translate-x-1/2
      z-50
      "
        >

            <div
                className="
        glass
        px-6
        py-4
        rounded-full
        flex
        items-center
        gap-8
        shadow-2xl
        "
            >

                <a
                    href="#"
                    className="
          font-bold
          text-lg
          "
                >
                    Jay.dev
                </a>

                {links.map((link) => (
                    <a
                        key={link}
                        href={`#${link}`}
                        className="
            text-gray-300
            hover:text-white
            transition
            capitalize
            "
                    >
                        {link}
                    </a>
                ))}

            </div>

        </motion.nav>
    );
}