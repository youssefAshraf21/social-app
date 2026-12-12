    import {
    FiX,
    FiMoreHorizontal,
    FiGlobe,
    FiThumbsUp,
    FiMessageCircle,
    FiShare2,
    FiSmile,
    } from "react-icons/fi";
    import { Link, useParams } from "react-router";
    import { useContext, useEffect, useState } from "react";
    import { isAxiosError } from "axios";
    import { GetSinglePost } from "../../services/post.services";
    import { getCommentPost } from "../../services/commnets.services";
    import { tokenContext } from "../../context/AuthContext";
    import type { Post, TopComment } from "../../types/newsfeed";
    import profileImage from "../../assets/profile.png";

    export default function PostDetails() {

    const [post, setPost] = useState<Post>();
    const [comments, setComments] = useState<TopComment[]>([]);
    const hasImage = !!post?.image;

    const { token } = useContext(tokenContext);
    const { postId } = useParams();

    async function getPostDetails() {
        try {
        const { data } = await GetSinglePost(token!, postId!);
        setPost(data.data.post);
        } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response);
        }
        }
    }

    async function getComments() {
        try {
        const { data } = await getCommentPost(token!, postId!);
        console.log(data.data.comments); // check this in the browser console
        setComments(data.data.comments);
        } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response);
        }
        }
    }

    useEffect(() => {
        if (!token || !postId) return;
        getPostDetails();
        getComments();
    }, [token, postId]);

    return (
        <main
        className={`flex h-screen flex-col overflow-hidden lg:flex-row ${
            hasImage ? "bg-black" : "bg-slate-100 p-4"
        }`}
        >
        {/* Left side: image */}
        {hasImage && (
            <section className="relative flex h-[40vh] min-w-0 items-center justify-center bg-black lg:h-full lg:flex-1">
            <Link to={"/home"}>
                <button className="absolute left-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-800 transition-colors hover:bg-white">
                <FiX size={20} />
                </button>
            </Link>

            <img
                src={post?.image}
                alt={post?.body}
                className="h-full w-full object-contain"
            />
            </section>
        )}

        {/* Right side */}
        <aside
            className={`flex min-h-0 flex-col bg-white ${
            hasImage
                ? "w-full flex-1 lg:h-full lg:w-96 lg:flex-none"
                : "mx-auto h-full w-full max-w-xl rounded-2xl border border-gray-200 shadow-sm"
            }`}
        >
            {/* User header */}
            <header className="flex items-start justify-between p-4">
            <div className="flex items-center gap-3">
                <img
                src={post?.user.photo}
                alt={post?.user.name}
                className="h-10 w-10 rounded-full object-cover"
                />
                <div className="leading-tight">
                <h3 className="text-sm font-bold text-gray-900">{post?.user.name}</h3>
                <p className="text-xs text-gray-500">@{post?.user.username}</p>
                <p className="flex items-center gap-1 text-[11px] text-gray-500">
                    {post?.createdAt &&
                    new Date(post.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                    })}
                    <span>·</span>
                    <FiGlobe size={11} /> {post?.privacy}
                </p>
                </div>
            </div>
            <button className="rounded-full p-1 text-gray-500 hover:bg-gray-100">
                <FiMoreHorizontal size={18} />
            </button>
            </header>

            {/* Post text */}
            <p className="px-4 pb-3 text-sm text-gray-800">{post?.body}</p>

            {/* Counters */}
            <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
            <span className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                <FiThumbsUp size={12} />
                </span>
                {post?.likesCount}
            </span>
            <span className="flex gap-3">
                <span>{post?.commentsCount} comments</span>
                <span>{post?.sharesCount} shares</span>
            </span>
            </div>

            {/* Action buttons */}
            <div className="mx-4 grid grid-cols-3 gap-1 border-y border-gray-200 py-1">
            <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
                <FiThumbsUp size={18} />
                Like
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
                <FiMessageCircle size={18} />
                Comment
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
                <FiShare2 size={18} />
                Share
            </button>
            </div>

            {/* Comments list (only this part scrolls) */}
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {comments.length === 0 && (
                <p className="text-center text-sm text-gray-500">No comments yet.</p>
            )}

            {comments.map((c) => (
                <div key={c._id} className="flex items-start gap-2.5">
                <img
                    src={c.commentCreator.photo}
                    alt={c.commentCreator.name}
                    className="h-8 w-8 rounded-full object-cover"
                />
                <div className="flex-1">
                    <div className="rounded-2xl bg-gray-100 px-3 py-2">
                    <h4 className="text-xs font-bold text-gray-900">
                        {c.commentCreator.name}
                    </h4>
                    <p className="text-sm text-gray-700">{c.content}</p>
                    {c.image && (
                        <img
                        src={c.image}
                        alt="Comment"
                        className="mt-2 max-h-48 rounded-lg object-cover"
                        />
                    )}
                    </div>
                    <div className="mt-1 flex gap-3 px-2 text-[11px] font-medium text-gray-500">
                    <button className="hover:underline">Like</button>
                    <button className="hover:underline">Reply</button>
                    <span>
                        {new Date(c.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        })}
                    </span>
                    </div>
                </div>
                </div>
            ))}
            </div>

            {/* Comment input */}
            <div className="flex items-center gap-2 border-t border-gray-200 p-3">
            <img
                src={profileImage}
                alt="Your avatar"
                className="h-8 w-8 rounded-full object-cover"
            />
            <div className="flex flex-1 items-center rounded-full bg-gray-100 px-3">
                <input
                type="text"
                placeholder="Write a comment..."
                className="w-full bg-transparent py-2 text-sm text-gray-800 outline-none placeholder:text-gray-500"
                />
                <FiSmile size={18} className="text-gray-500" />
            </div>
            </div>
        </aside>
        </main>
    );
    }