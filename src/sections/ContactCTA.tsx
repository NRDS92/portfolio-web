import { motion } from "framer-motion"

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

export const ContactCTA = () => {
    return (
        <section id="contact" className="py-32 px-6 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">

            <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-8"
            >

            {/* HEADLINE */}
            <motion.h2
                variants={fadeUp}
                className="text-4xl md:text-6xl font-bold leading-tight"
            >
                Let’s build something
                <br />
                <span className="text-gray-400">
                meaningful together
                </span>
            </motion.h2>

            {/* TEXT */}
            <motion.p
                variants={fadeUp}
                className="text-gray-400 text-lg max-w-xl mx-auto"
            >
                I’m currently open to new opportunities and collaborations.
                If you’re building something interesting or need a strong frontend
                engineer, let’s talk.
            </motion.p>

            {/* BUTTONS */}
            <motion.div
                variants={fadeUp}
                className="flex flex-col sm:flex-row gap-4 justify-center pt-6"
            >
                <a
                href="mailto:your@email.com"
                className="bg-white text-black px-8 py-4 rounded-2xl font-medium hover:scale-105 transition"
                >
                Contact Me
                </a>

                <a
                href="https://linkedin.com"
                target="_blank"
                className="border border-gray-600 px-8 py-4 rounded-2xl hover:bg-white hover:text-black transition"
                >
                LinkedIn
                </a>
            </motion.div>

            </motion.div>

        </div>
        </section>
    )
}