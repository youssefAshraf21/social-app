import { SearchField } from "@heroui/react";
import { LiaUserFriendsSolid } from "react-icons/lia";
import { FollowSugssesion } from "../../services/suggsetion.services";
import { useContext, useEffect, useState } from "react";
import SuggFrindCard from "../SuggFrindCard/SuggFrindCard";
import type { Friend } from "../../types/newsfeed";
import { tokenContext } from "../../context/AuthContext";
import { useNavigate } from "react-router";

export default function SuggestedSidebar() {
  const { token } = useContext(tokenContext);

  const [suggsesion , setSuggsesion] = useState<Friend[]>([])
  const navigate = useNavigate()

useEffect(()=> {
    async function getSuggestions() {
    try {
      const data = await FollowSugssesion(token!)
      setSuggsesion( data.data.data.suggestions)
            
    } catch (error) {
      console.log(error);
    }
  }
  getSuggestions()
},[token])

function showMore() {
  navigate("/suggestion")
}

const [search , setSearch] = useState<string>("")
const filtered = suggsesion.filter(
  (f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.username.toLowerCase().includes(search.toLowerCase())
);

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
                <SearchField
                name="primary-search"
                variant="primary"
                aria-label="search friend"
                value={search}
                onChange={setSearch}
              >
                <SearchField.Group className="bg-gray-100">
                  <SearchField.SearchIcon />
                  <SearchField.Input className="w-70" placeholder="Search Friend..." />
                  <SearchField.ClearButton />
                </SearchField.Group>
              </SearchField>
            </div>
              {filtered.slice(0,5).map((friend) => (
              <SuggFrindCard key={friend._id} friend={friend} />
            ))}
            <button
            onClick={()=> {
              showMore()
            }}
            className="w-full rounded-xl bg-gray-100 py-2 text-sm font-semibold text-blue-500 transition-colors duration-300 hover:bg-blue-100">
              Show more
            </button>
        </div>
      </div>
    </>
  )
}
