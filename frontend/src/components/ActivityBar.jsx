import React, { useState } from 'react'
import {AnimatePresence, motion} from "motion/react"
import { FaIcons } from 'react-icons/fa';

function ActivityIcon({icon:Icon,label,active,onClick}){
    const [hovered,setHovered]=useState(false);
    return (
        <div
        onMouseEnter={()=>setHovered(true)}
        onMouseLeave={()=>setHovered(false)}
        >

<motion.button onClick={onClick}>
    <AnimatePresence>
        {active && (
     
                <motion.div/>
        )}
    </AnimatePresence>

    <FaIcons/>

    <AnimatePresence>
        {active && (
     
                <motion.div/>
        )}
    </AnimatePresence>

    <AnimatePresence>
        {hovered && (
     
                <motion.div>
                    {label}

                    </motion.div>
        )}
    </AnimatePresence>

</motion.button>


        </div>
    )

}

const ActivityBar = ({showAiChat,showExplorer,showTerminal,setShowAiChat,setShowExplorer,setShowTerminal}) => {
   
  return (
    <div>
      <ActivityIcon icon={Files} 
      label={"Explorer"} 
      active={showExplorer}
      onClick={()=>setShowExplorer(v=> !v)}
      />

         <ActivityIcon icon={Bot} 
      label={"AI Chat"} 
      active={showAiChat}
      onClick={()=>setShowAiChat(v=> !v)}
      />

      <div>
        <div/>
            <ActivityIcon icon={SquareTerminal} 
      label={"Terminal"} 
      active={showTerminal}
      onClick={()=>setShowTerminal(v=> !v)}
      />
      </div>
    </div>
  )
}

export default ActivityBar
