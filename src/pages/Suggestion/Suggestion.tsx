    import { SearchField } from "@heroui/react";
    import { LiaUserFriendsSolid } from "react-icons/lia";
    import { FiArrowLeft } from "react-icons/fi";
    import SuggFrindCard from "../../components/SuggFrindCard/SuggFrindCard";
    import { useContext, useEffect, useState } from "react";
    import type { Friend } from "../../types/newsfeed";
    import { FollowSugssesion } from "../../services/suggsetion.services";
    import { tokenContext } from "../../context/AuthContext";
import { useNavigate } from "react-router";
    export default function Suggestion() {



    const { token } = useContext(tokenContext);

    const [suggsesion , setSuggsesion] = useState<Friend[]>([])
    const [visibleCount, setVisibleCount] = useState(30);
    const visibleFriends = suggsesion.slice(0, visibleCount);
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


    const [search , setSearch] = useState<string>("")
const filtered = suggsesion.filter(
  (f) =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.username.toLowerCase().includes(search.toLowerCase())
);


    return (
        <>
            <main className="min-h-screen bg-slate-100 px-4 py-4">
        <div className="mx-auto w-full max-w-3xl space-y-4">
            {/* Back button */}
            <button 
            onClick={()=>{navigate("/home")}}
            className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm transition-colors duration-300 hover:bg-gray-50">
            <FiArrowLeft size={16} />
            Back to feed
            </button>

            {/* Main container */}
            <section className="rounded-3xl border-2 border-gray-200 bg-white p-4 shadow-sm sm:p-5">
            {/* Title + count */}
            <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
            <LiaUserFriendsSolid className="shrink-0 text-blue-500" size={22} />
            <h1 className="text-base font-bold text-gray-900 sm:text-xl">
                    All Suggested Friends
                </h1>
                </div>
                <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-semibold text-gray-500">
                {visibleFriends.length}
                </span>
            </div>

            {/* Search */}
            <div className="mt-4">
                <SearchField
                name="all-friends-search"
                variant="primary"
                aria-label="search friend"
                value={search}
                onChange={setSearch}
                className="w-full"
                >
                <SearchField.Group className="w-full rounded-xl border-2 border-gray-200 bg-slate-50">
                    <SearchField.SearchIcon />
                    <SearchField.Input
                    className="w-full"
                    placeholder="Search by name or username..."
                    />
                    <SearchField.ClearButton />
                </SearchField.Group>
                </SearchField>
            </div>

            {/* Cards grid: 1 column on mobile, 2 on larger screens */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {filtered.slice(0, visibleCount).map((friend) => (
                <SuggFrindCard key={friend._id} friend={friend} />
                ))}
            </div>
            {visibleCount < suggsesion.length && (
                <button
                    onClick={() => setVisibleCount(visibleCount + 30)}
                    className="mt-4 w-full rounded-xl bg-gray-100 py-2 text-sm font-semibold text-blue-500 hover:bg-blue-100"
                >
                    Load more
                </button>
                )}
            </section>
        </div>
        </main>   
        </>
    )
    }
