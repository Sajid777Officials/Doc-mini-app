import React, { useState, useRef } from 'react'; 
import Card from './Card';

const Foreground = () => {
  const ref = useRef(null); 

  const data = [
   
    {
      desc: "This is the first card with a sky blue tag.",
      filesize: ".9mb",
      close: true,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "sky" }
    },
    {
      desc: "This is the second card, it has an upload tag.",
      filesize: ".4mb",
      close: false, 
      tag: { isOpen: true, tagTitle: "Upload", tagColor: "green" }
    },
    {
      desc: "This is the third card, another download tag.",
      filesize: "1.2mb",
      close: true,
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" }
    },
    {
      desc: "Fifth card added. This one is also green.",
      filesize: "1.5mb",
      close: true, 
      tag: { isOpen: true, tagTitle: "Upload", tagColor: "green" }
    },
    {
      desc: "Final new card, number six.",
      filesize: "0.5mb",
      close: false, 
      tag: { isOpen: true, tagTitle: "Download Now", tagColor: "sky" }
    }
  ];

  return (
    <div>
    
      <div ref={ref} className='fixed top-0 left-0 z-[3] w-full h-full flex gap-10 flex-wrap p-5 overflow-y-auto'>
        {data.map((item, index) => (
          <Card key={index} data={item} reference={ref} /> 
        ))}
      </div>
    </div>
  )
}

export default Foreground;