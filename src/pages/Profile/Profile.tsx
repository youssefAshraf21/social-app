
import { FiBookmark, FiFileText, FiMail, FiUsers } from "react-icons/fi";
import { userContext } from "../../context/UserContext";
import { useContext, useEffect, useState } from "react";
import { isAxiosError } from "axios";
import { GetSavedPosts, GetUserPosts } from "../../services/post.services";
import { tokenContext } from "../../context/AuthContext";
import type { Post } from "../../types/newsfeed";
import PostCard from "../../components/post/post";

export default function Profile() {
    const { user } = useContext(userContext);
    const { token } = useContext(tokenContext);

    const userId = user?._id;

    const [userPosts, setUserPosts] = useState<Post[]>([]);
    const [savedPosts, setSavedPosts] = useState<Post[]>([]);

    const [active, setActive] = useState<boolean>(true);

    const [loadingSaved, setLoadingSaved] = useState(false);

    // Get user's own posts
    async function getPostsOfUser() {
        if (!token || !userId) return;

        try {
            const { data } = await GetUserPosts(token, userId);

            const finaleData = data.data.posts;

            setUserPosts(finaleData);
            console.log(finaleData);

        } catch (error) {
            if (isAxiosError(error)) {
                console.log(error.response?.data);
            }
        }
    }

    // Get saved posts
 async function getSavedPosts() {
    if (!token) return;

    setLoadingSaved(true);

    try {
        const data = await GetSavedPosts(token);
        console.log("Saved data:", data.data);

        setSavedPosts(data.data.bookmarks ?? data.data.posts ?? []);
    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        }
    } finally {
        setLoadingSaved(false);
    }
}

    useEffect(() => {
        if (!token || !userId) return;

        getPostsOfUser();
    }, [token, userId]);

    return (
        <div className="container mx-auto mt-5 space-y-4 px-3 sm:space-y-6">

            {/* Profile card */}
            <section className="overflow-hidden rounded-2xl bg-white shadow-sm sm:rounded-3xl">

                {/* Cover */}
                <div className="h-36 bg-linear-to-r from-slate-800 via-blue-900 to-sky-500 sm:h-60" />

                {/* Profile information */}
                <div className="-mt-12 mx-3 rounded-2xl bg-linear-to-b from-slate-100/90 to-white px-4 pb-5 pt-5 shadow-md sm:-mt-16 sm:mx-8 sm:rounded-3xl sm:px-7 sm:pb-7 sm:pt-6">

                    <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">

                        {/* User information */}
                        <div className="flex items-center gap-3 sm:gap-4">
                            <img
                                src={user?.photo}
                                alt={user?.name}
                                className="h-20 w-20 shrink-0 rounded-full border-4 border-white bg-slate-200 object-cover ring-2 ring-blue-100 sm:h-28 sm:w-28"
                            />

                            <div className="min-w-0">
                                <h1 className="z-50 truncate text-2xl font-extrabold text-slate-900 sm:text-4xl">
                                    {user?.name}
                                </h1>

                                <p className="truncate text-base text-slate-500 sm:text-lg">
                                    @{user?.email}
                                </p>

                                <span className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                                    <FiUsers size={12} />
                                    Route Posts member
                                </span>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-2 sm:gap-3 xl:flex">
                            {[
                                {
                                    label: "Followers",
                                    value: user?.followersCount
                                },
                                {
                                    label: "Following",
                                    value: user?.followingCount
                                },
                                {
                                    label: "Bookmarks",
                                    value: user?.bookmarksCount
                                }
                            ].map((stat) => (
                                <div
                                    key={stat.label}
                                    className="rounded-2xl border border-slate-200 bg-white py-2 text-center sm:py-3 xl:w-40"
                                >
                                    <p className="text-[10px] font-semibold uppercase text-slate-500 sm:text-xs">
                                        {stat.label}
                                    </p>

                                    <p className="text-2xl font-bold text-slate-900 sm:text-3xl">
                                        {stat.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* About and posts stats */}
                    <div className="mt-5 grid gap-3 sm:gap-4 md:grid-cols-3">

                        {/* About */}
                        <div className="min-h-32 rounded-2xl border border-slate-200 bg-slate-50 p-4 md:col-span-2 md:min-h-40">
                            <h2 className="mb-3 text-sm font-bold text-slate-900">
                                About
                            </h2>

                            <div className="space-y-2 text-sm text-slate-600">
                                <p className="flex items-center gap-2 break-all">
                                    <FiMail size={16} className="shrink-0" />
                                    {user?.email}
                                </p>

                                <p className="flex items-center gap-2">
                                    <FiUsers size={16} className="shrink-0" />
                                    Active on Route Posts
                                </p>
                            </div>
                        </div>

                        {/* Posts stats */}
                        <div className="grid grid-cols-2 gap-3 md:grid-cols-1">

                            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                                <p className="text-xs font-bold uppercase text-blue-900">
                                    My Posts
                                </p>

                                <p className="text-2xl font-bold text-slate-900">
                                    {userPosts.length}
                                </p>
                            </div>

                            <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4">
                                <p className="text-xs font-bold uppercase text-blue-900">
                                    Saved Posts
                                </p>

                                <p className="text-2xl font-bold text-slate-900">
                                    {user?.bookmarksCount}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="h-4 sm:h-6" />
            </section>

            {/* Tabs */}
            <section className="flex items-center justify-between gap-2 rounded-2xl bg-white p-2 shadow-sm sm:p-3">

                <div className="flex gap-1 rounded-xl bg-slate-100 p-1">

                    {/* My Posts button */}
                    <button
                        type="button"
                        onClick={() => setActive(true)}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300 sm:gap-2 sm:px-4 ${
                            active
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-slate-700 hover:bg-slate-200"
                        }`}
                    >
                        <FiFileText size={16} />
                        My Posts
                    </button>

                    {/* Saved button */}
                    <button
                        type="button"
                        onClick={() => {
                            setActive(false);
                            getSavedPosts();
                        }}
                        className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300 sm:gap-2 sm:px-4 ${
                            !active
                                ? "bg-white text-blue-600 shadow-sm"
                                : "text-slate-700 hover:bg-slate-200"
                        }`}
                    >
                        <FiBookmark size={16} />
                        Saved
                    </button>

                </div>

                <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
                    {active ? userPosts.length : savedPosts.length}
                </span>
            </section>

            {/* Posts content */}
            <div>
              {active ? (
                userPosts.length === 0 ? (
                  <p>No posts yet.</p>
                ) : (
                  userPosts.map((post) => (
                    <PostCard
                      key={post._id}
                      post={post}
                      refetchPosts={getPostsOfUser}
                    />
                  ))
                )
              ) : loadingSaved ? (
                <p>Loading saved posts...</p>
              ) : !Array.isArray(savedPosts) ? (
                <p>Something went wrong loading saved posts.</p>
              ) : savedPosts.length === 0 ? (
                <p>No saved posts yet.</p>
              ) : (
                savedPosts.map((post) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    refetchPosts={getSavedPosts}
                  />
                ))
              )}
            </div>
        </div>
    );
}
