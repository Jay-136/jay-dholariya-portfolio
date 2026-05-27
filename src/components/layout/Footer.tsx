export default function Footer() {
    return (
        <footer
            className="
        border-t
        border-white/10
        py-10
        px-6
        "
        >

            <div
                className="
          max-w-7xl
          mx-auto
          flex
          flex-col
          md:flex-row
          items-center
          justify-between
          gap-5
          "
            >

                <p className="text-gray-400">
                    © 2026 Jay Dholariya.
                    All rights reserved.
                </p>

                <p className="text-gray-500 text-sm">
                    Built with Next.js + TailwindCSS
                </p>

            </div>

        </footer>
    );
}