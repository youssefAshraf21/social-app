import { IoMdPersonAdd } from "react-icons/io";

import img from "../../assets/vite.svg"
import { Button } from "@heroui/react";


export default function SuggFrindCard() {
  return (
    <>
      <div className="w-full border border-gray-200 p-3 rounded-xl">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                    <img
                        src={img}
                        className="w-10 h-10 rounded-full object-cover"
                        alt="User"
                    />
                    <div>
                        <h3 className="font-bold text-sm text-gray-800">
                        Alaa Ashraf
                        </h3>
                        <p className="text-xs text-gray-400">
                        @alaaashraf
                        </p>
                    </div>
                    </div>
                    <Button className="flex items-center gap-1 bg-blue-100 text-blue-500 rounded-full px-3 py-2 text-xs font-semibold min-w-0 hover:bg-blue-200 transition-all duration-300">
                    <IoMdPersonAdd size={14} />
                    Follow
                    </Button>
                </div>
                <div className="mt-2">
                    <span className="inline-block px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-500">
                    522 followers
                    </span>
                </div>
            </div>
    </>
  )
}
