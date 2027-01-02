import { useSelector } from "react-redux";
import FolderItem from "./Folder";
import { Folder, FolderOpen, ChevronRight } from "lucide-react";
import { useState } from "react";

const Explorer = () => {
  const { currentProject } = useSelector((state) => state.project);
  const { files = [], loading } = useSelector(
    (state) => state.file || {}
  );

  const [expanded, setExpanded] = useState(true);

  if (loading) {
    return (
      <div className="p-4 text-sm text-gray-500">
        Loading files...
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-[#111111] text-white">
      <div className="px-4 py-3 border-b border-white/[0.06]">
        <h2 className="text-xs font-semibold tracking-wider text-gray-400 uppercase">
          Explorer
        </h2>
      </div>

      {currentProject && (
        <div className="py-2">
          {/* Project Root Folder */}
          <div
            onClick={() => setExpanded((prev) => !prev)}
            className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-white/[0.05]"
          >
            <span
              className={`text-gray-500 transition-transform ${
                expanded ? "rotate-90" : ""
              }`}
            >
              <ChevronRight size={14} />
            </span>

            {expanded ? (
              <FolderOpen size={16} className="text-orange-400" />
            ) : (
              <Folder size={16} className="text-orange-400" />
            )}

            <span className="text-sm font-semibold text-gray-200 truncate">
              {currentProject.name}
            </span>
          </div>

          {/* Project Files */}
          {expanded && (
            <div>
              {files.map((item) => (
                <FolderItem
                  key={item._id}
                  item={item}
                  depth={1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Explorer;