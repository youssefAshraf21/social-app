    import { useContext, useState } from "react";
    import { Button } from "@heroui/react";
    import { IoMdPersonAdd } from "react-icons/io";
    import { isAxiosError } from "axios";
    import type { Friend } from "../../types/newsfeed";
    import { tokenContext } from "../../context/AuthContext";
    import { userContext } from "../../context/UserContext";
    import { FollowUser } from "../../services/user.services";

    export default function SuggFrindCard({ friend }: { friend: Friend }) {
    const { token } = useContext(tokenContext);
    const { setUser } = useContext(userContext);
    const [isFollowing, setIsFollowing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function handleFollow() {
        if (!token || isLoading) return;

        setIsLoading(true);
        try {
        await FollowUser(token, friend._id);
        setUser((user) => user
            ? { ...user, followingCount: user.followingCount + (isFollowing ? -1 : 1) }
            : null);
        setIsFollowing((prev) => !prev);
        } catch (error) {
        console.log(isAxiosError(error) ? error.response?.data : error);
        } finally {
        setIsLoading(false);
        }
    }

    return (
        <div className="w-full rounded-xl border border-gray-200 p-3">
        <div className="flex min-w-0 items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
            <img src={friend.photo} className="h-10 w-10 rounded-full object-cover" alt={friend.name} />
            <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-gray-800">{friend.name}</h3>
                <p className="truncate text-xs text-gray-400">{friend.username}</p>
            </div>
            </div>

            <Button
            onPress={handleFollow}
            isDisabled={isLoading}
            className="flex shrink-0 items-center gap-1 rounded-full bg-blue-100 px-2 py-2 text-xs font-semibold text-blue-500 transition-all duration-300 hover:bg-blue-200 sm:px-3"
            >
            <IoMdPersonAdd size={14} />
            {isLoading ? "Loading..." : isFollowing ? "Following" : "Follow"}
            </Button>
        </div>

        <div className="mt-2">
            <span className="inline-block rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-500">
            {friend.followersCount} followers
            </span>
        </div>
        </div>
    );
    }