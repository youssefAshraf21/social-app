import { SearchField } from "@heroui/react";
import { LiaUserFriendsSolid } from "react-icons/lia";
import SuggFrindCard from "../SuggFrindCard/SuggFrindCard";

export default function SuggestedSidebar() {
  return (
    <>
      <div className="col-span-3 bg-white p-4 rounded-2xl shadow-md space-y-1">
        <div className="flex flex-col items-center justify-center gap-3 p-1">
            <div className="flex justify-between align-items-center w-full">
                <div className="flex items-center gap-2">
                    <LiaUserFriendsSolid className="text-blue-400" size={24} />
                    <h1 className="text-lg font-bold">Suggested Friends</h1>
                </div>
                <span className="bg-gray-200 px-2 rounded-full text-gray-500">5</span>
            </div>
            <div>
                <SearchField name="primary-search" variant="primary">
                    <SearchField.Group className={"bg-gray-100"}>
                    <SearchField.SearchIcon />
                    <SearchField.Input className="w-70 " placeholder="Search Friend..." />
                    <SearchField.ClearButton />
                    </SearchField.Group>
                </SearchField>
            </div>
            <SuggFrindCard />
        </div>
      </div>
    </>
  )
}
