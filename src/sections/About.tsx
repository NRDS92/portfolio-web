import { motion } from "framer-motion"

const container = {
    hidden: {},
    show: {
        transition: {
        staggerChildren: 0.2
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

export const About = () => {
    return (
        <section id="about" className="py-32 px-6 bg-black text-white">
        <div className="max-w-5xl mx-auto">

            <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-10"
            >

            {/* HEADER */}
            <motion.div variants={fadeUp}>
                <p className="text-sm text-gray-500 mb-3">
                About Me
                </p>

                <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Building products, not just interfaces
                </h2>
            </motion.div>

            {/* CONTENT */}
            <motion.div
                variants={container}
                className="grid md:grid-cols-2 gap-12 text-gray-400 text-lg leading-relaxed"
            >

                {/* LEFT */}
                <div className="space-y-6">
                <motion.p variants={fadeUp}>
                    I’m a Frontend Engineer specialized in React and TypeScript,
                    focused on building scalable and user-centric digital products.
                </motion.p>

                <motion.p variants={fadeUp}>
                    My approach goes beyond writing code, I design and develop
                    solutions that solve real user problems and create meaningful
                    experiences.
                </motion.p>

                <motion.p variants={fadeUp}>
                    I care deeply about performance, usability and clean architecture,
                    ensuring every product is both efficient and intuitive.
                </motion.p>
                </div>

                {/* RIGHT */}
                <div className="space-y-6">
                <motion.p variants={fadeUp}>
                    Currently, I’m building VECI, a mobile platform connecting
                    Latin communities abroad through events, businesses and cultural
                    experiences.
                </motion.p>

                <motion.p variants={fadeUp}>
                    Through this project, I’ve taken full ownership of the product,
                    from idea and UX decisions to frontend architecture and backend
                    integration.
                </motion.p>

                <motion.p variants={fadeUp}>
                    Based in Germany, I bring an international perspective combined
                    with a strong product mindset and a focus on building things that
                    truly matter.
                </motion.p>
                </div>

            </motion.div>

            </motion.div>

        </div>
        </section>
    )
}