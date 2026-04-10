import { motion } from "framer-motion"

const container = {
    hidden: {},
    show: {
        transition: {
        staggerChildren: 0.15
        }
    }
}

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
        opacity: 1,
        y: 0,
        transition: {
        duration: 0.6,
        ease: [0.25, 0.1, 0.25, 1] as const
        }
    }
}

const skills = [
    {
        title: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind"]
    },
    {
        title: "Product & UX",
        items: ["UX Thinking", "User Flows", "Feature Design", "Performance"]
    },
    {
        title: "Backend",
        items: ["Node.js", "MongoDB", "REST APIs"]
    },
    {
        title: "Tools",
        items: ["Git", "Figma", "Agile", "Testing"]
    }
]

export const Skills = () => {
    return (
        <section className="py-32 px-6 bg-black text-white">
        <div className="max-w-6xl mx-auto">

            <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-16"
            >

            {/* HEADER */}
            <motion.div variants={fadeUp}>
                <p className="text-sm text-gray-500 mb-3">
                Skills
                </p>

                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Technologies & capabilities
                </h2>
            </motion.div>

            {/* GRID */}
            <motion.div
                variants={container}
                className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
            >

                {skills.map((group, index) => (
                <motion.div
                    key={index}
                    variants={fadeUp}
                    className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-gray-600 transition"
                >
                    <h3 className="text-lg font-semibold mb-4">
                    {group.title}
                    </h3>

                    <ul className="space-y-2 text-gray-400 text-sm">
                    {group.items.map((item, i) => (
                        <li key={i}>• {item}</li>
                    ))}
                    </ul>
                </motion.div>
                ))}

            </motion.div>

            </motion.div>

        </div>
        </section>
    )
}