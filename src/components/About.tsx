
export default function About() {
  const techStack = [
    { name: 'HTML', icon: '/tech/html5-icon.webp' },
    { name: 'CSS', icon: '/tech/css-icon.webp' },
    { name: 'JavaScript', icon: '/tech/javascript-icon.webp' },
    { name: 'TypeScript', icon: '/tech/typescript-icon.webp' },
    { name: 'Tailwind CSS', icon: '/tech/tailwind-icon.webp' },
    { name: 'React', icon: '/tech/react-icon.webp' },
    { name: 'Next js', icon: '/tech/nextjs-icon.webp' },
    { name: 'Node js', icon: '/tech/nodejs-icon.webp' },
    { name: 'Vite', icon: '/tech/vite-icon.webp' },
    { name: 'Express js', icon: '/tech/express-icon.webp' },
    { name: 'PHP', icon: '/tech/php-icon.webp' },
    { name: 'MySQL', icon: '/tech/mysql-icon.webp' },
    { name: 'PostgreSQL', icon: '/tech/postgresql-icon.webp' },
    { name: 'Git', icon: '/tech/git-icon.webp' },
    { name: 'github', icon: '/tech/github-icon.webp' },
    { name: 'Vercel', icon: '/tech/vercel-icon.webp' },
  ]

  const aboutme = [
    {
      content: "<p>Hi, my name is Leo Anggoro a Full-Stack Developer, with a strong passion for building scalable web applications. I’m also a freelancer based in Bandung, Indonesia.</p><p>My journey into web development began back in vocational school, where I built my very first website. Since then, I’ve been continuously learning from YouTube tutorials and hands-on projects to exploring the latest AI tools and technologies.</p><p>Over time, I became more curious about how websites actually work from the frontend experience to the backend logic. That curiosity led me to build and release my own project, <a href='https://lebipay.com' target='_blank'>lebipay.com</a></p><p>Launching that project deepened my passion for web development even further, motivating me to keep learning new technologies, frameworks, and best practices.</p><p>Here are some of the tools and technologies I use on a daily basis:</p>",
    }
  ]

  return (
    <div id="about" className="scroll-m-16 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-2 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <h2 className="auto-show text-[1.5rem] tablet:text-3xl font-bold text-[#fafaff] mb-2">About me</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 ">
          <div className="auto-show">
            {aboutme.map((item, index) => {
                return (
                  <div
                  key={index}
                  className="flex flex-col gap-3 text-[14.5px] tablet:text-[15px] text-gray-400 leading-[1.62em] tracking-[.2px] "
                  dangerouslySetInnerHTML={{ __html: item.content}}
                  />
                )
              })
            }
          </div>
          <div className="auto-show">
            <div className="grid grid-cols-4 items-center tablet:grid-cols-5 tablet:items-left gap-2 ">
              {techStack.map((tech, index) => (
                <div key={index} className="flex flex-col items-center p-2">
                  <img src={tech.icon} alt={tech.name} loading="lazy" className='w-[2.5rem] aspect-square object-contain' title={tech.name} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      </div>
  )
}