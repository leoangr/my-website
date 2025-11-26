import Link from 'next/link'
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'

export default function Hero() {

  const contact = [
    {
      icon: <FaInstagram size={22} />, url: "https://www.instagram.com/leo.angr"
    },
    {
      icon: <FaLinkedin size={22} />, url: "https://in.linkedin.com/in/leoangr"
    },
    {
      icon: <FaGithub size={22} />, url: "https://github.com/leoangr"
    }
  ]

  return (
    <section className="relative mt-[7rem] px-4 sm:px-6 lg:px-8 tablet:mt-[12rem] min-h-screen">
      <div className="max-w-7xl mx-auto py-2 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="fade-in-up">
            <h1 className="text-[1.4rem] text-center tablet:text-left md:text-[1.8rem] text-[#fafaff] mb-4">
              Hi, I'm<br />
              <span className="text-[#fafaff] text-[40px] md:text-[4rem] font-semibold">Leo Anggoro</span>
            </h1>
            <p className="text-[1.1rem] md:text-xl tracking-[1px] text-gray-400 text-center tablet:text-left mb-8">
              Fullstack Developer | Frontend Developer
            </p>
            <div className="flex flex-col items-center tablet:flex-row gap-4">
              <Link
                href="mailto:leoangr12@gmail.com"
                className="border-2 border-[#007dff] text-[#007dff] px-6 py-2 tablet:px-8 tablet:py-3 text-[14.5px] rounded-lg font-medium hover:bg-[#007dff] w-[fit-content] hover:text-white transition-colors"
              >
                Get In Touch
              </Link>
            </div>
            <div className="flex gap-6 items-center justify-center mt-[3rem] tablet:item-left tablet:justify-start ">
              {contact.map((item, index) => {
                return (
                  <a key={index} href={item.url} target='_blank'>
                    <span className="text-[#fafaff] hover:text-[#007dff] ">
                      {item.icon}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>
          <div className="flex justify-center mt-[4rem] tablet:mt-0 lg:justify-end fade-in-up">
            <div className="relative">
              <img src="/icons/icon-hero.gif" alt="hero icon" className="max-w-[200px] tablet:max-w-[400px] object-contain" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}