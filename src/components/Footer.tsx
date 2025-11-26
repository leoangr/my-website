import Link from 'next/link'
import { FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa'

export default function Footer() {

  const year = new Date().getFullYear()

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
    <footer id="contact" className="py-16 pb-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-2 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <h2 className="auto-show text-[1.5rem] tablet:text-3xl font-bold text-[#fafaff] mb-2 text-center">Let's connect</h2>
        <p className="auto-show text-gray-300 text-[14.5px] mb-8 text-center">
          I'm always open to discussing new opportunities and interesting projects. Feel free to reach out!
        </p>
        
        <div className="auto-show flex justify-center my-[5rem] ">
          <a href="mailto:leoangr12@gmail.com"
            className="p-[10px] border-2 border-[#007dff] text-[#007dff] rounded-md text-[14.5px] hover:bg-[#007dff] hover:text-[#fafaff] ">
            Send me email
          </a>
        </div>

        <h3 className="text-[#fafaff] font-semibold text-[1.1rem] text-center mb-4">Find me on</h3>
        <div className="flex justify-center space-x-6 mb-8">
          { contact.map((item) => {
            return (
              <Link
                href={item.url}
                className="text-gray-400 hover:text-[#007dff] transition-colors"
                aria-label="icon contact"
                target='_blank'
              >
                {item.icon}
              </Link>
            )
          }) }
        </div>
        
        <div className="mt-[2rem] ">
          <p className="text-gray-400 text-[13px] text-center ">
            ©{year} Leo Anggoro. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}