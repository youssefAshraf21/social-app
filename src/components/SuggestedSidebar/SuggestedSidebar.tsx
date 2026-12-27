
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

    const [suggsesion, setSuggsesion] = useState<Friend[]>([]);
    const [search, setSearch] = useState<string>("");

    const navigate = useNavigate();

    useEffect(() => {
        if (!token) return;

        async function getSuggestions() {
            try {
                const data = await FollowSugssesion(token!);
                setSuggsesion(data.data.data.suggestions);
            } catch (error) {
                console.log(error);
            }
        }

        getSuggestions();
    }, [token]);

    const filtered = suggsesion.filter(
        (f) =>
            f.name.toLowerCase().includes(search.toLowerCase()) ||
            f.username.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <>
          <div className="relative block w-full min-w-0 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm sm:p-4 md:sticky md:top-28 md:self-start">
            <div className="flex flex-col gap-3">

                {/* Header */}
                <div className="flex w-full items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <LiaUserFriendsSolid className="shrink-0 text-blue-400" size={24} />

                        <h1 className="text-base font-bold sm:text-lg">
                            Suggested Friends
                        </h1>
                    </div>

                    <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-500">
                        {filtered.length}
                    </span>
                </div>

                {/* Search */}
                <SearchField
                    name="primary-search"
                    variant="primary"
                    aria-label="search friend"
                    value={search}
                    onChange={setSearch}
                >
                    <SearchField.Group className="w-full bg-gray-100">
                        <SearchField.SearchIcon />
                        <SearchField.Input
                            className="w-full min-w-0"
                            placeholder="Search Friend..."
                        />
                        <SearchField.ClearButton />
                    </SearchField.Group>
                </SearchField>

                {/* Friends */}
                {filtered.length > 0 ? (
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
                        {filtered.slice(0, 5).map((friend) => (
                            <SuggFrindCard
                                key={friend._id}
                                friend={friend}
                            />
                        ))}
                    </div>
                ) : (
                    <p className="py-4 text-center text-sm text-gray-500">
                        No friends found.
                    </p>
                )}

                {/* Show More */}
                <button
                    onClick={() => navigate("/suggestion")}
                    className="w-full rounded-xl bg-gray-100 py-2.5 text-sm font-semibold text-blue-500 transition-colors duration-300 hover:bg-blue-100"
                >
                    Show more
                </button>

            </div>
        </div>
        </>
    );
}
