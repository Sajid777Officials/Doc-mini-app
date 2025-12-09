import React from 'react';
import { motion } from "framer-motion"; 


const FileIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
  </svg>
);


const DownloadIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className || "w-4 h-4"}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);


const CloseIcon = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className || "w-5 h-5"}>
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// --- Card Component ---
const Card = ({ data, reference }) => {
  return (
    <div>
      <motion.div
        drag
        dragConstraints={reference}
        whileDrag={{ scale: 1.1 }}
        dragElastic={0.1}
        dragTransition={{ bounceStiffness: 100, bounceDamping: 30 }}
        className='relative flex-shrink-0 w-60 h-72 rounded-[45px] bg-zinc-900/90 text-white px-8 py-10 overflow-hidden'
      >

        <FileIcon />
        
        <p className="text-sm mt-5 font-semibold leading-tight">{data.desc}</p>

        <div className='footer absolute bottom-0 w-full left-0'>
          <div className='flex items-center justify-between py-3 px-8'>
            <h5>{data.filesize}</h5>
            <span className='w-7 h-7 bg-zinc-200 rounded-full flex items-center justify-center'>
              
              {data.close 
                ? <CloseIcon className='text-black w-4 h-4' /> 
                : <DownloadIcon className='text-zinc-800 w-4 h-4' />
              }
            </span>
          </div>

         
          {data.tag.isOpen && (
            <div className={`tag w-full py-4 flex ${
              data.tag.tagColor === "sky" ? "bg-sky-600" : "bg-green-600"
            } items-center justify-center`}>
              <h3 className='text-sm font-semibold'>{data.tag.tagTitle}</h3>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default Card;