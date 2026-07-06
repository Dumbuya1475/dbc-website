"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Eye } from "lucide-react"

export function MissionVisionSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="mission-vision" className="py-24 bg-slate-50" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
            Our Mission & Vision
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-600 text-lg max-w-2xl mx-auto">
            Guiding our commitment to sustainable change and child welfare in Sierra Leone
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-secondary/10 rounded-2xl flex items-center justify-center">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Our Mission</h3>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">
              Dream Big for Children Organization is dedicated to protecting vulnerable children and strengthening families in Sierra Leone through education, healthcare, child protection, and economic empowerment programs. We believe every child deserves the opportunity to dream big and reach their full potential.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-shadow"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Eye className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary">Our Vision</h3>
            </div>
            <p className="text-slate-600 text-lg leading-relaxed">
              We envision a Sierra Leone where every child has access to quality education, healthcare, and protection. A future where communities are empowered, families are strengthened, and children can grow up healthy, safe, and with the tools to create lasting change in their own communities and beyond.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
