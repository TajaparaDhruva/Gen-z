import React from 'react'
import { FaAmazon, FaGit, FaGithub, FaLinkedinIn, FaMicrosoft, FaTwitter, FaWhatsapp, FaYoutube } from 'react-icons/fa'

export default function Partner() {
  const partners = [
    { icon: FaMicrosoft, color: "hover:bg-blue-600", link: "https://account.microsoft.com/profile/" },
    { icon: FaTwitter, color: "hover:bg-blue-400", link: "https://x.com/PATEL_DHARMI225" },
    { icon: FaWhatsapp, color: "hover:bg-green-500", link: "https://www.whatsapp.com" },
    { icon: FaYoutube, color: "hover:bg-red-600", link: "https://www.youtube.com/@DharmiPatel-x5l" },
    { icon: FaLinkedinIn, color: "hover:bg-gray-900", link: "https://www.linkedin.com/in/dharmi-patel-0b899b389/" },
    // { icon: FaGit, color: "hover:bg-orange-600", link: "https://git-scm.com" },
    // { icon: FaAmazon, color: "hover:bg-amber-500", link: "https://www.amazon.com" },
  ];

  return (
    <div className='w-full bg-white '>
      <div className='container mx-auto pb-7 flex flex-col gap-8 items-center'>
        <h1 className='font-bold text-4xl sm:text-5xl text-slate-900'>Trusted by 10k+ partners...</h1>
        <div className='w-full flex flex-wrap gap-4 sm:gap-6 md:gap-8 justify-center items-center'>
            {partners.map((PartnerIcon, index) => (
              <a 
                key={index}
                href={PartnerIcon.link}
                target="_blank"
                rel="noreferrer"
                className={`w-14 h-14 sm:w-20 sm:h-20 border-2 border-amber-400 flex items-center justify-center rounded-full hover:scale-110 active:scale-95 duration-300 transition-all cursor-pointer group ${PartnerIcon.color}`}
              >
                <PartnerIcon.icon className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-slate-700 group-hover:text-white transition-colors duration-300' />
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}

