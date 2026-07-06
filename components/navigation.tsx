"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { usePathname } from "next/navigation"

export function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHomePage = pathname === "/"

  const navLinks = [
    { href: isHomePage ? "#about" : "/#about", label: "Who We Are", isAnchor: true },
    { href: isHomePage ? "#mission-vision" : "/#mission-vision", label: "Mission & Vision", isAnchor: true },
    { href: isHomePage ? "#focus" : "/#focus", label: "Focus Areas", isAnchor: true },
    { href: "/activities", label: "Activities", isAnchor: false },
    { href: "/gallery", label: "Gallery", isAnchor: false },
    { href: isHomePage ? "#partners" : "/#partners", label: "Our Partners", isAnchor: true },
    // { href: "/founder", label: "Our Founder", isAnchor: false },
    { href: isHomePage ? "#contact" : "/#contact", label: "Contact", isAnchor: true },
  ]

  function isActive(href: string) {
    if (href.startsWith("#") || href.startsWith("/#")) return false
    return pathname === href || pathname.startsWith(href + "/")
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
        {/* Logo */}
        <Link href="/">
          <motion.div
            className="flex items-center gap-3 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src="/logoIcon.jpg"
              alt="DBC Logo"
              className="w-12 h-12 object-contain rounded-lg"
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-xl leading-none text-primary tracking-tight">
                DREAM BIG
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground font-bold mt-1">
                For every child
              </span>
            </div>
          </motion.div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm font-bold text-slate-600">
          {navLinks.map((link, index) =>
            link.isAnchor ? (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
                className="hover:text-primary transition-colors whitespace-nowrap"
              >
                {link.label}
              </motion.a>
            ) : (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index, duration: 0.5 }}
              >
                <Link
                  href={link.href}
                  className={`whitespace-nowrap transition-colors ${
                    isActive(link.href) ? "text-primary border-b-2 border-secondary pb-0.5" : "hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              </motion.div>
            )
          )}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button asChild className="bg-secondary text-primary hover:bg-secondary/90 rounded-full shadow-md">
              <a href={isHomePage ? "#donate" : "/#donate"}>Donate</a>
            </Button>
          </motion.div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-primary shadow-sm transition-colors hover:bg-slate-50"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b shadow-xl overflow-hidden"
          >
            <div className="p-4 sm:p-6 flex flex-col gap-1.5 font-bold">
              {navLinks.map((link) =>
                link.isAnchor ? (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setTimeout(() => setMobileMenuOpen(false), 100)}
                    className="flex items-center justify-between rounded-xl px-3 py-3 text-slate-600 transition-colors hover:bg-slate-50 hover:text-primary"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Go</span>
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-3 transition-colors ${
                      isActive(link.href)
                        ? "bg-secondary/10 text-primary"
                        : "text-slate-600 hover:bg-slate-50 hover:text-primary"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-400">Open</span>
                  </Link>
                )
              )}
              <a
                href={isHomePage ? "#donate" : "/#donate"}
                onClick={() => setTimeout(() => setMobileMenuOpen(false), 100)}
                className="mt-2 rounded-xl bg-secondary px-3 py-3 text-center font-semibold text-primary transition-colors hover:bg-secondary/90"
              >
                Donate Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
