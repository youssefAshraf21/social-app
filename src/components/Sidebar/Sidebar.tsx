import { useState } from "react";
import { GrDocumentText } from "react-icons/gr";
import { LiaMagicSolid } from "react-icons/lia";
import { TiWorldOutline } from "react-icons/ti";
import { RiBookmarkLine } from "react-icons/ri";



export default function Sidebar() {

    const [active, setActive] = useState("all");
  return (
    <>
      
      <div className="col-span-2 bg-white p-4 rounded-2xl shadow-md space-y-1">
            <button
            onClick={()=> setActive("all")}
            className={active === "all" 
                    ? "flex items-center justify-start gap-2 w-full text-blue-700 bg-blue-50 font-bold py-2 px-4 rounded-lg transition-all duration-300"
                    : "flex items-center justify-start gap-2 w-full text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300" }>
              <GrDocumentText size={18} />
              Feed
            </button>
            <button
            onClick={()=> setActive("following")}
            className={active === "following" 
                    ? "flex items-center justify-start gap-2 w-full text-blue-700 bg-blue-50 font-bold py-2 px-4 rounded-lg transition-all duration-300"
                    : "flex items-center justify-start gap-2 w-full text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300" }>
              <LiaMagicSolid size={18} />
              My posts
            </button>
            <button
            onClick={()=> setActive("bookmarks")}
            className={active === "bookmarks" 
                    ? "flex items-center justify-start gap-2 w-full text-blue-700 bg-blue-50 font-bold py-2 px-4 rounded-lg transition-all duration-300"
                    : "flex items-center justify-start gap-2 w-full text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300" }>
              <TiWorldOutline size={18} />
              Community
            </button>
            <button
            onClick={()=> setActive("profile")}
            className={active === "profile" 
                    ? "flex items-center justify-start gap-2 w-full text-blue-700 bg-blue-50 font-bold py-2 px-4 rounded-lg transition-all duration-300"
                    : "flex items-center justify-start gap-2 w-full text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-100 transition-all duration-300" }>
              <RiBookmarkLine size={18} />
              Saved
            </button>
          </div>
    </>
  )
}
