'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navItems = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
    { name: "Resume", href: "https://drive.google.com/file/d/1adOApUx9QUUgJl-nO9LISUfmgitZp-2l/view", highlight: true}
  ]

  return (
    <nav className="fade-from-top fixed w-full top-0 z-[100] backdrop-blur-sm">
      <div className="max-w-7xl mx-auto py-1 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <div className="flex justify-between items-center h-14">
          <a href="/" className="flex-shrink-0">
            <img src="/icons/logo.png" alt="logo" className="w-[40px] tablet:w-[50px] object-contain" />
          </a>
          
          {/* Desktop menu */}
          <div className="hidden tablet:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  target={item.highlight ? "_blank" : ""}
                  className={`hover:text-[#fafaff] px-3 py-2 text-[15px] font-medium rounded-[6px] transition-colors ${
                  item.highlight
                  ? "border-2 border-[#007dff] text-[#007dff] hover:bg-[#007dff]"
                  : "text-gray-500"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="tablet:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500"
            >
              <svg className="h-[1.6rem] w-[1.6rem]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
      {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="tablet:block">
                <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-gray-400 hover:text-[#fafaff] block px-3 py-2 rounded-md text-base font-medium"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>  
      )}
      </AnimatePresence>
    </nav>
  )
}