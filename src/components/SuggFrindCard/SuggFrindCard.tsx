import { IoMdPersonAdd } from "react-icons/io";

import { Button } from "@heroui/react";
import type { Friend } from "../../types/newsfeed";


export default function SuggFrindCard({friend}: {friend: Friend}) {
  return (
    <>
      <div className="w-full border border-gray-200 p-3 rounded-xl">
                <div className="flex min-w-0 items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                    <img
                        src={friend.photo}
                        className="w-10 h-10 rounded-full object-cover"
                        alt="User"
                    />
                    <div className="min-w-0">
                        <h3 className="truncate text-sm font-bold text-gray-800">
                        {friend.name}
                        </h3>
                        <p className="truncate text-xs text-gray-400">
                        {friend.username}
                        </p>
                    </div>
                    </div>
                    <Button className="flex shrink-0 items-center gap-1 rounded-full bg-blue-100 px-2 py-2 text-xs font-semibold text-blue-500 transition-all duration-300 hover:bg-blue-200 sm:px-3">
                    <IoMdPersonAdd size={14} />
                    Follow
                    </Button>
                </div>
                <div className="mt-2">
                    <span className="inline-block px-2 py-1 rounded-full bg-gray-100 text-xs text-gray-500">
                    {friend.followersCount} followers
                    </span>
                </div>
            </div>
    </>
  )
}
