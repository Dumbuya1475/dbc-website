"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const focusAreas = [
  {
    image: "/Education/kids.jpg",
    imageAlt: "Children learning in a classroom",
    title: "Education",
    description:
      "We support most vulnerable children with school materials, follow-up, and encouragement to ensure they stay in school and succeed.",
    link: "/programs/education",
  },
  {
    image: "/Community/community-discussion.jpg",
    imageAlt: "Community members in a discussion about child protection",
    title: "Child Protection",
    description:
      "We work with families and communities to protect children, prevent abuse, and promote family-based care.",
    link: "/programs/protection",
  },
  {
    image: "/Activities/Maleria/image105.jpg",
    imageAlt: "A child eating a healthy meal",
    title: "Health & Well-being",
    description:
      "We promote child nutrition, psychosocial well-being, and healthy development through community support.",
    link: "/programs/health",
  },
  {
    image: "/Community/community.jpg",
    imageAlt: "Community collaboration and support meeting",
    title: "Empowerment & Collaboration",
    description:
      "We empower the most vulnerable families through skills training and livelihoods support and collaborate with partners to create sustainable impact.",
    link: "/programs/empowerment",
  },
];

export function FocusAreas() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="focus" className="py-24 bg-slate-100" ref={ref}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl font-extrabold text-primary mb-4">
            How We Help
          </h2>
          <p className="text-slate-600 font-medium">
            Focused strategies for long-term community transformation.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {focusAreas.map((area, index) => (
            <Link key={area.title} href={area.link}>
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                }
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white p-5 rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all border border-transparent hover:border-secondary group cursor-pointer h-full"
              >
                <div className="mb-6 overflow-hidden rounded-[1.75rem] bg-slate-100">
                  <img
                    src={area.image}
                    alt={area.imageAlt}
                    className="h-40 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading={index === 0 ? "eager" : "lazy"}
                    decoding="async"
                    fetchPriority={index === 0 ? "high" : "auto"}
                  />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-secondary transition-colors">
                  {area.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  {area.description}
                </p>
                <div className="flex items-center gap-2 text-primary group-hover:text-secondary transition-colors font-semibold text-sm mt-4">
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
