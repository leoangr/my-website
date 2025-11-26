import Link from 'next/link'
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa'

export default function Projects() {
  const projects = [
    {
      title: 'Lebipay.com',
      image: '/images/LebiPay-Preview.webp',
      description: 'Website Top-up platform for Games, E-wallet, Gojek, Maxim, and others ',
      tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
      liveUrl: 'https://lebipay.com',
      sourceUrl: ''
    },
    {
      title: 'Portofolio Website',
      image: '/images/portofolio-image-preview.webp',
      description: 'My personal portfolio website showcasing my projects',
      tech: ['Next js'],
      liveUrl: 'https://leoanggoro.my.id',
      sourceUrl: ''
    },
    {
      title: 'QRzee',
      image: '/images/qrcode-preview.webp',
      description: 'You can generate url or text message into qr code',
      tech: ['Next Js', 'Tailwind', 'Vercel'],
      liveUrl: 'https://qrzee.vercel.app',
      sourceUrl: 'https://github.com/leoangr/qrzee'
    },
    {
      title: 'Simple REST API With PHP & MySQL',
      image: '/images/rest-api-php-mysql.webp',
      description: 'A simple REST API built using PHP and MySQL that supports full CRUD operations for managing data efficiently.',
      tech: ['PHP', 'MySQL'],
      liveUrl: '',
      sourceUrl: 'https://github.com/leoangr/php-rest-api'
    },
    {
      title: 'Build REST API With Node, Express, PostgreSQL',
      image: '/images/rest-api-node-preview.webp',
      description: 'REST API With Node, Express and PostgreSQL that can handle CRUD functions',
      tech: ['Node js', 'Express js', 'PostgreSQL' ],
      liveUrl: '',
      sourceUrl: 'https://github.com/leoangr/node-express-postgres-crud-api'
    }
  ]

  return (
    <section id="projects" className="py-16 sm:px-6 lg:px-8">
      <div className="max-w-full tablet:max-w-7xl mx-auto py-2 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <h2 className="auto-show text-[1.5rem] tablet:text-3xl px-8 tablet:px-4 font-bold text-[#fafaff] mb-2">Projects</h2>
        <div className="auto-show flex gap-8 pl-4 pr-2 mt-[2rem] overflow-x-scroll scroll-container">
          {projects.map((project, index) => (
            <div
              key={index}
              className="flex flex-col shadow-md w-[250px] mini:w-[300px] md:w-[320px] tablet:w-[400px] "
            >
              <div className="w-[250px] mini:w-[300px] md:w-[320px] tablet:w-[400px] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-[250px] mini:w-[300px] md:w-[320px] tablet:w-[400px] h-full rounded-lg object-cover"
                />
              </div>

              <h3 className="text-[1rem] font-bold text-[#fafaff] mt-4">{project.title}</h3>
              <p className="text-gray-400 text-[14px] leading-6 mt-2 ">{project.description}</p>

              <div className="flex flex-wrap gap-3">
                {project.tech.map((item) => {
                  return (
                    <p key={item} className="text-[#fafaff] text-[13px] mt-4">{item}</p>
                  )
                })}
              </div>

              <div className="flex gap-6 mt-6">
                {project.liveUrl ? (
                  <a href={project.liveUrl} target='_blank' className="flex items-center whitespace-nowrap gap-2 text-[14px] text-gray-400 hover:text-[#007dff] " >
                    <FaExternalLinkAlt size={14} />
                    Visit website
                  </a>
                ) : (
                  <span className="flex items-center whitespace-nowrap gap-2 text-[14px] text-gray-400 cursor-default opacity-50 " >
                    <FaExternalLinkAlt size={14} />
                    Visit website
                  </span>
                )
                }
                
                {project.sourceUrl ? (
                  <Link
                    href={project.sourceUrl}
                    className="flex items-center whitespace-nowrap gap-2 text-[14px] text-gray-400 hover:text-[#007dff] transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaGithub size={14} />
                    Source code
                  </Link>
                ) : (
                  <span
                    className="flex items-center whitespace-nowrap gap-2 text-[14px] text-gray-400 cursor-default opacity-50"
                    title="Source code not available"
                  >
                    <FaGithub size={14} />
                    Source code
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}