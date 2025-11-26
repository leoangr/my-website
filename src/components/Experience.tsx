"use client"

import { useState } from "react"
import { FaCalendarAlt, FaExternalLinkAlt } from "react-icons/fa"

export default function Experience() {
  const [selectedExperience, setSelectedExperience] = useState("Working Experience")

  const experience: Record<string,
    {
      title: string,
      type: string,
      time: string,
      company: string,
      certification: string,
      responsibilities: string,
    }[]
  > = {
    "Working Experience": [
      {
        title: 'Freelance',
        type: 'Freelance',
        time: '2025 - Now',
        company: '',
        certification: '',
        responsibilities:'<p>Build Fullstack Web Applications</p>'
      },
      {
        title: 'Fullstack Developer',
        type: 'Freelance',
        time: 'Apr - Jun 2025',
        company: 'Lebipay.com',
        certification: '',
        responsibilities:'<p>Developed full website including frontend and backend and improving page load speed by 80%</p><p>Built and secured custom REST API for data operations and backend processes</p><p>Integrated Duitku Payment Gateway API, reducing transaction failure rate by 15% and enhancing payment reliability</p><p>Developed OTP-based Login and Signup system to streamline user authentication and membership registration</p>'
      },
    ],
    "Professional Certifications": [
      {
        title: 'Bootcamp Full-stack Web Developer',
        type: 'Learning',
        time: 'Mar 16 - July 7, 2025',
        company: 'Harisenin.com',
        certification: 'https://drive.google.com/file/d/18PSKIp5lYm-Wrcg4p6CghnrAkRZY0Ogv/view?usp=drivesdk',
        responsibilities: ''
      },
      {
        title: 'EF SET English Certificate',
        type: 'Testing',
        time: 'Nov 9, 2025',
        company: 'EF SET',
        certification: 'https://cert.efset.org/prtNFb',
        responsibilities: ''
      },
    ]
  }

  const dataExperience = experience[selectedExperience]


  return (
    <section id="experience" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto py-2 px-4 sm:px-[2rem] tablet:px-[5rem] lg:px-8">
        <h2 className="auto-show text-[1.5rem] tablet:text-3xl font-bold text-[#fafaff] mb-2">My Experience</h2>
        <div className="flex flex-col gap-4 tablet:gap-8 tablet:flex-row space-y-8">
          <div className="auto-show flex flex-row tablet:flex-col gap-3 mt-[2rem] overflow-x-scroll scroll-container tablet:overflow-x-visible ">
            {Object.keys(experience).map((item, index) => {
              return (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedExperience(item)}
                  className={`p-[10px] text-[14.5px] whitespace-nowrap outline-none rounded-lg h-[fit-content] bg-none ${
                    selectedExperience === item
                    ? 'border-2 border-[#007dff] text-center text-[#007dff] font-medium'
                    : 'border-0 text-gray-400 text-left hover:translate-x-1 hover:text-[#007dff] transition-all'
                  }`}
                >
                  {item}
                </button>
              )
            })}
          </div>
          <div className="auto-show flex flex-col gap-6 w-[100%] ">
            {dataExperience.map((exp, index) => {
              return (
                <div key={index}>
                  <h3 className="text-[1.07rem] font-semibold text-[#fafaff] mb-2">{exp.company ? `${exp.title} -` : exp.title} <span className="text-[#007dff]">{exp.company}</span></h3>
                  <p className="text-[14.5px] text-gray-400 mb-4 ">
                    { selectedExperience === "Working Experience"
                    ? (
                      <span className="py-[2px] px-[4px] text-[13.5px] rounded-[6px] bg-[#007dff] text-[#fafaff] mr-2 ">{exp.type}</span>
                    ) : '' }
                    { selectedExperience === "Professional Certifications"
                    ? (
                      <span className="flex items-center gap-2">
                        <FaCalendarAlt />
                        {exp.time}
                      </span>
                    ) : exp.time
                    }
                    </p>
                    { selectedExperience === "Working Experience" 
                    ? (
                      <div className="flex flex-col with-bullets text-gray-400 text-[14.5px] leading-6 " 
                        dangerouslySetInnerHTML={{ __html: exp.responsibilities}} 
                      />
                    ) : ''
                    }
                    { selectedExperience === "Professional Certifications" 
                    ? (
                        <a href={exp.certification} target="_blank" className="flex items-center gap-2 text-[14.5px] text-gray-400 hover:text-[#007dff] ">
                          View Certificated
                          <FaExternalLinkAlt size={16} />
                        </a>
                    ) : ''
                    }
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}