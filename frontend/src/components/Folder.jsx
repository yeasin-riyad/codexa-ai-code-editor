import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronRight,
  Folder,
  FolderOpen,
  File,
} from "lucide-react";
import { getFolderColor, getFileColor  } from "../../utils/customizeIcon";


const FolderItem = ({ item, depth = 0 }) => {
  const [expanded, setExpanded] = useState(false);

  const isFolder = item.type === "folder";
  const folderColor = getFolderColor(item.name);

  const handleClick = () => {
    if (isFolder) {
      setExpanded((prev) => !prev);
    }
  };

  return (
    <div>
      <div
        onClick={handleClick}
        style={{ paddingLeft: `${depth * 14 + 10}px` }}
        className="group flex items-center gap-2 py-[5px] pr-3 cursor-pointer text-sm text-gray-400 hover:bg-white/[0.05] hover:text-white transition-colors"
      >
        {isFolder ? (
          <>
            <ChevronRight
              size={14}
              className={`shrink-0 transition-transform duration-200 ${
                expanded ? "rotate-90" : ""
              }`}
            />

            {expanded ? (
              <FolderOpen
                size={16}
                className={`shrink-0 ${folderColor}`}
              />
            ) : (
              <Folder
                size={16}
                className={`shrink-0 ${folderColor}`}
              />
            )}
          </>
        ) : (
          <>
            <span className="w-[14px] shrink-0" />

            <File
              size={15}
              className={`shrink-0 ${getFileColor(item.name)}`}
            />
          </>
        )}

        <span className="truncate">{item.name}</span>
      </div>

      <AnimatePresence initial={false}>
        {isFolder && expanded && item.children?.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {item.children.map((child) => (
              <FolderItem
                key={child._id}
                item={child}
                depth={depth + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FolderItem;