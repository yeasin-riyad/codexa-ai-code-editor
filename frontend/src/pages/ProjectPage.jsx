
import { useState } from 'react';
import ActivityBar from '../components/ActivityBar'
import TopBar from '../components/TopBar'
import { AnimatePresence } from 'motion/react';
import Explorer from '../components/Explorer';


const ProjectPage = () => {
     const [showExplorer,setShowExplorer]=useState(false)
    const [showAiChat,setShowAiChat]=useState(false);
    const [showTerminal,setShowTerminal]=useState(false);
      const [showPreview, setShowPreview] = useState(false);

    
  return (
    <div>
      <div/>
      <div/>
      <TopBar showPreview={showPreview} setShowPreview={setShowPreview}/>
      <div>
        <ActivityBar
        showAiChat={showAiChat}
        showExplorer={showExplorer}
        showTerminal={showTerminal}
        setShowAiChat={setShowAiChat}
        setShowExplorer={setShowExplorer}
        setShowTerminal={setShowTerminal}
        />
        <AnimatePresence initial={false}>
            {
                showExplorer && (
                    <Explorer/>
                )
            }
            
        </AnimatePresence>
      </div>
    </div>
  )
}

export default ProjectPage
