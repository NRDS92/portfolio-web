import { motion } from "framer-motion"

import homeImg from '../assets/discover.webp'
import eventImg from '../assets/CreateEvent.webp'
import businessImg from '../assets/profile.webp'

/* ANIMATION VARIANTS */

// container controla el stagger (uno por uno)
const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25
    }
  }
}

// todos entran desde la izquierda
const slideLeft = {
  hidden: { opacity: 0, x: -60 },
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const
    }
  }
}

export const FeaturedProject = () => {
  return (
    <section className="py-32 px-6 bg-black text-white overflow-hidden" id="projects">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mb-24"
        >
          <motion.p variants={slideLeft} className="text-sm text-gray-500 mb-4">
            Featured Project
          </motion.p>

          <motion.h2
            variants={slideLeft}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            A mobile platform designed
            <br />
            for real community connection
          </motion.h2>
        </motion.div>

        {/* SECTION 1 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">

          {/* TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <motion.h3 variants={slideLeft} className="text-2xl font-semibold">
              The Problem
            </motion.h3>

            <motion.p variants={slideLeft} className="text-gray-400">
              Discovering Latin events, businesses, and cultural experiences
              abroad is fragmented across platforms like Instagram, WhatsApp,
              and word-of-mouth.
            </motion.p>

            <motion.p variants={slideLeft} className="text-gray-400">
              Users miss opportunities daily simply because information
              isn’t centralized.
            </motion.p>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={homeImg}
              alt="Home Screen"
              className="w-[260px] rounded-[32px] shadow-2xl border border-gray-800"
              loading="lazy"
            />
          </motion.div>

        </div>

        {/* SECTION 2 */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">

          {/* IMAGE */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={eventImg}
              alt="Event Screen"
              className="w-[260px] rounded-[32px] shadow-2xl border border-gray-800"
              loading="lazy"
            />
          </motion.div>

          {/* TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <motion.h3 variants={slideLeft} className="text-2xl font-semibold">
              The Solution
            </motion.h3>

            <motion.p variants={slideLeft} className="text-gray-400">
              VECI centralizes discovery into a single platform where users
              can explore events, connect with businesses, and engage with
              their community.
            </motion.p>

            <motion.p variants={slideLeft} className="text-gray-400">
              Designed with a mobile-first mindset, focusing on simplicity,
              speed, and engagement.
            </motion.p>
          </motion.div>

        </div>

        {/* SECTION 3 */}
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* TEXT */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="space-y-6"
          >
            <motion.h3 variants={slideLeft} className="text-2xl font-semibold">
              Built for Growth
            </motion.h3>

            <motion.p variants={slideLeft} className="text-gray-400">
              The platform includes business profiles, user interaction systems,
              and a marketplace — creating a scalable ecosystem.
            </motion.p>

            <motion.p variants={slideLeft} className="text-gray-400">
              Every feature was designed to increase engagement and retention.
            </motion.p>
          </motion.div>

          {/* IMAGE */}
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <img
              src={businessImg}
              alt="Business Screen"
              className="w-[260px] rounded-[32px] shadow-2xl border border-gray-800"
              loading="lazy"
            />
          </motion.div>

        </div>

      </div>
    </section>
  )
}