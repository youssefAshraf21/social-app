
import { useContext, useEffect, useRef, useState } from "react";
import { isAxiosError } from "axios";

import PostCard from "../../components/post/post";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedSidebar from "../../components/SuggestedSidebar/SuggestedSidebar";
import PostSkeleton from "../../components/PostSkeleton/PostSkeleton";
import CreatPost from "../../components/post/CreatPost";

import type { Post } from "../../types/newsfeed";

import { tokenContext } from "../../context/AuthContext";
import { userContext } from "../../context/UserContext";

import {
    GetAllPost,
    GetFollowingFeed,
    GetSavedPosts,
    GetUserPosts,
} from "../../services/post.services";

type FeedView = "feed" | "myPosts" | "community" | "saved";

const PAGE_SIZE = 10;

async function fetchPosts(
    view: FeedView,
    token: string,
    page: number,
    userId?: string
): Promise<Post[]> {
    let result: unknown;

    if (view === "feed") {
        const response = await GetFollowingFeed(token, page, PAGE_SIZE);
        result = response.data.posts;

    } else if (view === "myPosts") {
        if (!userId) return [];

        const response = await GetUserPosts(
            token,
            userId,
            page,
            PAGE_SIZE
        );

        result = response.data.data.posts;

    } else if (view === "community") {
        const response = await GetAllPost(token, page, PAGE_SIZE);
        result = response.data.data.posts;

    } else {
        const response = await GetSavedPosts(token, page, PAGE_SIZE);
        result = response.data.bookmarks ?? response.data.posts;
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
    const [loadingMore, setLoadingMore] = useState<boolean>(false);

    const [error, setError] = useState("");
    const [active, setActive] = useState<FeedView>("feed");

    const [currentPage, setCurrentPage] = useState<number>(1);
    const [hasMore, setHasMore] = useState<boolean>(true);

    const bottomRef = useRef<HTMLDivElement | null>(null);
    const requestId = useRef(0);

    useEffect(() => {
        if (!token) {
            setPosts([]);
            setLoading(false);
            return;
        }

        const currentRequestId = ++requestId.current;
        const authToken = token;

        async function loadPosts() {
            try {
                if (currentPage === 1) {
                    setLoading(true);
                } else {
                    setLoadingMore(true);
                }

                setError("");

                const result = await fetchPosts(
                    active,
                    authToken,
                    currentPage,
                    user?._id
                );

                if (requestId.current !== currentRequestId) return;

                if (currentPage === 1) {
                    setPosts(result);
                } else {
                    setPosts(prev => {
                        const existingIds = new Set(
                            prev.map(post => post._id)
                        );

                        const newPosts = result.filter(
                            post => !existingIds.has(post._id)
                        );

                        return [...prev, ...newPosts];
                    });
                }

                setHasMore(result.length === PAGE_SIZE);

            } catch (error) {
                if (requestId.current === currentRequestId) {
                    setError(
                        isAxiosError(error)
                            ? error.response?.data?.message ??
                            "Could not load posts."
                            : error instanceof Error
                                ? error.message
                                : "Could not load posts."
                    );
                }
            } finally {
                if (requestId.current === currentRequestId) {
                    setLoading(false);
                    setLoadingMore(false);
                }
            }
        }

        void loadPosts();

        return () => {
            requestId.current += 1;
        };

    }, [active, token, user?._id, currentPage]);

    // Detect when the user reaches the bottom
    useEffect(() => {
        const target = bottomRef.current;

        if (!target) return;

        const observer = new IntersectionObserver(
            entries => {
                if (
                    entries[0].isIntersecting &&
                    hasMore &&
                    !loading &&
                    !loadingMore &&
                    !error
                ) {
                    setCurrentPage(prev => prev + 1);
                }
            },
            {
                threshold: 0.1
            }
        );

        observer.observe(target);

        return () => {
            observer.disconnect();
        };

    }, [hasMore, loading, loadingMore, error]);

    // Refresh posts from the beginning
    function getPosts() {
        setPosts([]);
        setCurrentPage(1);
        setHasMore(true);
        setError("");

        if (currentPage === 1) {
            // Trigger a fresh request when already on page 1
            requestId.current += 1;
            setLoading(true);
            void refreshPosts();
        }
    }

    async function refreshPosts() {
        if (!token) return;

        const currentRequestId = ++requestId.current;

        try {
            const result = await fetchPosts(
                active,
                token,
                1,
                user?._id
            );

            if (requestId.current === currentRequestId) {
                setPosts(result);
                setHasMore(result.length === PAGE_SIZE);
            }
        } catch (error) {
            if (requestId.current === currentRequestId) {
                setError(
                    isAxiosError(error)
                        ? error.response?.data?.message ??
                          "Could not load posts."
                        : "Could not load posts."
                );
            }
        } finally {
            if (requestId.current === currentRequestId) {
                setLoading(false);
            }
        }
    }

    function selectView(view: FeedView) {
        if (view === active) {
            getPosts();
            return;
        }

        setPosts([]);
        setCurrentPage(1);
        setHasMore(true);
        setError("");
        setLoading(true);
        setActive(view);
    }

    return (
        <main className="container mx-auto mt-4 w-full px-3 sm:px-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">

                {/* Left Sidebar */}
                <div className="min-w-0 md:col-span-3 xl:col-span-2">
                    <Sidebar
                        active={active}
                        setActive={selectView}
                    />
                </div>

                {/* Posts */}
                <div className="min-w-0 space-y-4 md:col-span-9 xl:col-span-7">

                    {(active === "feed" || active === "community") && (
                        <CreatPost refetchPosts={getPosts} />
                    )}

                    {loading && currentPage === 1 ? (
                        <PostSkeleton />
                    ) : error && posts.length === 0 ? (
                        <p
                            role="alert"
                            className="py-6 text-center text-red-600"
                        >
                            {error}
                        </p>
                    ) : posts.length === 0 ? (
                        <p className="py-6 text-center text-gray-500">
                            {active === "feed"
                                ? "No posts from people you follow yet."
                                : active === "myPosts"
                                    ? "You haven't posted anything yet."
                                    : active === "community"
                                        ? "There are no community posts yet."
                                        : "You haven't saved any posts yet."}
                        </p>
                    ) : (
                        <>
                            {posts.map(post => (
                                <PostCard
                                    key={post._id}
                                    post={post}
                                    refetchPosts={getPosts}
                                />
                            ))}

                            {/* Bottom observer */}
                            <div
                                ref={bottomRef}
                                className="h-10"
                            />

                            {loadingMore && (
                                <p className="py-5 text-center text-gray-500">
                                    Loading more posts...
                                </p>
                            )}

                            {error && (
                                <p
                                    role="alert"
                                    className="py-4 text-center text-red-600"
                                >
                                    {error}
                                    <button
                                        onClick={() => setCurrentPage(prev => prev)}
                                        className="ml-2 font-bold underline"
                                    >
                                        Retry
                                    </button>
                                </p>
                            )}

                            {!hasMore && (
                                <p className="py-5 text-center text-gray-500">
                                    You've reached the end.
                                </p>
                            )}
                        </>
                    )}
                </div>

                {/* Suggested Friends */}
                <div className="relative z-10 block w-full min-w-0 md:col-span-12 xl:col-span-3">
                    <SuggestedSidebar />
                </div>

            </div>
        </main>
    );
}
