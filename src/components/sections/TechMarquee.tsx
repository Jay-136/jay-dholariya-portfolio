const techs = [
    "Python",
    "Django",
    "FastAPI",
    "DRF",
    "PostgreSQL",
    "Redis",
    "Docker",
    "AWS",
    "OpenAI",
    "LangChain",
    "React",
    "TailwindCSS",
    "MongoDB",
    "TensorFlow"
];

export default function TechMarquee() {
    return (
        <section className="py-10 overflow-hidden">

            <div
                className="
          flex
          gap-6
          whitespace-nowrap
          animate-[marquee_20s_linear_infinite]
          "
            >

                {[...techs, ...techs].map((tech, index) => (
                    <div
                        key={index}
                        className="
              glass
              px-6
              py-3
              rounded-full
              text-sm
              "
                    >
                        {tech}
                    </div>
                ))}

            </div>

        </section>
    );
}