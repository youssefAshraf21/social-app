import { useContext, useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";
import PostCard from "../../components/post/post";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedSidebar from "../../components/SuggestedSidebar/SuggestedSidebar";
import type { Post } from "../../types/newsfeed";
import { tokenContext } from "../../context/AuthContext";
import { userContext } from "../../context/UserContext";
import {
    GetAllPost,
    GetFollowingFeed,
    GetSavedPosts,
    GetUserPosts,
} from "../../services/post.services";
import PostSkeleton from "../../components/PostSkeleton/PostSkeleton";
import CreatPost from "../../components/post/CreatPost";

type FeedView = "feed" | "myPosts" | "community" | "saved";

async function fetchPosts(view: FeedView, token: string, userId?: string): Promise<Post[]> {
    let result: unknown;
    switch (view) {
        case "feed": {
            const response = await GetFollowingFeed(token);
            result = response.data.posts;
            break;
        }
        case "myPosts": {
            if (!userId) return [];
            const response = await GetUserPosts(token, userId);
            result = response.data.data.posts;
            break;
        }
        case "community": {
            const response = await GetAllPost(token);
            result = response.data.data.posts;
            break;
        }
        case "saved": {
            const response = await GetSavedPosts(token);
            result = response.data.bookmarks ?? response.data.posts;
            break;
        }
    }

    if (!Array.isArray(result)) {
        throw new Error(`The ${view} posts response was invalid.`);
    }
    return result as Post[];
}

export default function NewsFeed() {
    const [posts, setPosts] = useState<Post[]>([]);
    const { token } = useContext(tokenContext);
    const { user } = useContext(userContext);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState("");
    const [active, setActive] = useState<FeedView>("feed");
    const requestId = useRef(0);

    async function getPosts() {
        const currentRequestId = ++requestId.current;
        if (!token) {
            setPosts([]);
            setLoading(false);
            return;
        }
        setLoading(true);
        setError("");

        try {
            const result = await fetchPosts(active, token, user?._id);
            if (requestId.current === currentRequestId) {
                setPosts(result);
            }
        } catch (error) {
            if (requestId.current === currentRequestId) {
                setError(
                    isAxiosError(error)
                        ? error.response?.data?.message ?? "Could not load posts."
                        : error instanceof Error
                            ? error.message
                            : "Could not load posts."
                );
            }
        } finally {
            if (requestId.current === currentRequestId) {
                setLoading(false);
            }
        }
    }

    useEffect(() => {
        const currentRequestId = ++requestId.current;
        if (!token) return;
        const authToken = token;

        async function loadPosts() {
            try {
                const result = await fetchPosts(active, authToken, user?._id);
                if (requestId.current === currentRequestId) {
                    setPosts(result);
                    setError("");
                }
            } catch (error) {
                if (requestId.current === currentRequestId) {
                    setError(
                        isAxiosError(error)
                            ? error.response?.data?.message ?? "Could not load posts."
                            : error instanceof Error
                                ? error.message
                                : "Could not load posts."
                    );
                }
            } finally {
                if (requestId.current === currentRequestId) {
                    setLoading(false);
                }
            }
        }
        void loadPosts();
        return () => {
            requestId.current += 1;
        };
    }, [active, token, user?._id]);

    function selectView(view: FeedView) {
        if (view === active) {
            void getPosts();
            return;
        }
        setLoading(true);
        setActive(view);
    }

    return (
        <main className="container mx-auto mt-4 w-full px-3 sm:px-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">

                <div className="min-w-0 md:col-span-3 xl:col-span-2">
                    <Sidebar active={active} setActive={selectView} />
                </div>

                <div className="min-w-0 space-y-4 md:col-span-9 xl:col-span-7">
                    {(active === "feed" || active === "community") && (
                        <CreatPost refetchPosts={getPosts} />
                    )}

                    {loading ? (
                        <PostSkeleton />
                    ) : error ? (
                        <p role="alert" className="py-6 text-center text-red-600">
                            {error}
                        </p>
                    ) : posts.length === 0 ? (
                        <p className="py-6 text-center text-gray-500">
                            {active === "feed" ? "No posts from people you follow yet."
                                : active === "myPosts" ? "You haven't posted anything yet."
                                    : active === "community" ? "There are no community posts yet."
                                        : "You haven't saved any posts yet."}
                        </p>
                    ) : (
                        posts.map((post) => (
                            <PostCard
                                key={post._id}
                                post={post}
                                refetchPosts={getPosts}
                            />
                        ))
                    )}

                </div>

                <div className="min-w-0 py-3 md:col-span-12 xl:col-span-3">
                    <SuggestedSidebar />
                </div>

            </div>
        </main>
    );
}