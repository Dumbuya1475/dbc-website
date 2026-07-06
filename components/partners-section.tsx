"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Handshake } from "lucide-react"

export function PartnersSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const partners = [
    {
            name: "New harvest development office (NEHADO)",
      description: "Collaborating on local development and community outreach initiatives.",
      image: "/Partner_logos/logo1.jpg",
    },
    {
      name: "Morning Star Clinic",
      description: "Collaborating on local development and community outreach initiatives.",
      image: "/Partner_logos/logo2.jpg",
    },
    {
            name: "SOS Children's Villages Sierra Leone - Bo",
      description: "Partnering to support child welfare and community services in Bo.",

      image: "/Partner_logos/logo3.jpg",
    },
  ]

  return (
    <section id="partners" className="py-24 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <motion.div variants={itemVariants} className="flex items-center justify-center gap-3 mb-6">
            <Handshake className="w-8 h-8 text-secondary" />
            <span className="text-secondary font-bold uppercase tracking-[0.2em] text-xs">Collaborations</span>
          </motion.div>
          <motion.h2 variants={itemVariants} className="text-4xl md:text-5xl font-extrabold text-primary mb-6">
            Our Partners
          </motion.h2>
          <motion.p variants={itemVariants} className="text-slate-600 text-lg max-w-2xl mx-auto">
            We work collaboratively with local and international organizations to strengthen our impact and reach more families and communities.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {partners.map((partner, index) => (
            <motion.div
              key={partner.name}
              variants={itemVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              transition={{ delay: index * 0.1 }}
              // className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-slate-100"
              className="rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow border border-slate-100"
            >
              <div className="flex flex-col items-start gap-6">
                <img
                  src={partner.image}
                  alt={partner.name}
                  className="w-fit h-30 object-cover rounded-xl flex-shrink-0"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-primary mb-2">{partner.name}</h3>
                  <p className="text-slate-600 leading-relaxed">{partner.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mt-16 bg-gradient-to-r from-primary to-primary/90 rounded-3xl p-10 text-white text-center"
        >
          <h3 className="text-2xl font-bold mb-3">Become a Partner</h3>
          <p className="text-white/90 max-w-2xl mx-auto mb-6">
            Are you an organization interested in collaborating with us? We welcome partnerships that strengthen our mission to support vulnerable children and families.
          </p>
          <a
            href="#contact"
            className="inline-block bg-white text-primary font-bold px-8 py-3 rounded-full hover:bg-slate-50 transition-colors"
          >
            Get in Touch
          </a>
        </motion.div>
      </div>
    </section>
  )
}
