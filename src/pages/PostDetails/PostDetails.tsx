    import {
    FiArrowLeft,
    FiThumbsUp,
    FiMessageCircle,
    FiShare2,
    FiRepeat,
    FiMoreHorizontal,
    FiGlobe,
    } from "react-icons/fi";

    export default function PostDetails() {
    return (
        <main className="min-h-screen bg-slate-100 px-4 py-4">
        <div className="mx-auto w-full max-w-3xl space-y-4">
            {/* Back button */}
            <button className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm transition-colors duration-300 hover:bg-gray-50">
            <FiArrowLeft size={16} />
            Back
            </button>

            <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
            {/* Header */}
            <header className="flex items-start justify-between border-b border-gray-200 p-4">
                <div className="flex items-center gap-3">
                <img
                    src="https://via.placeholder.com/80"
                    alt="User avatar"
                    className="h-11 w-11 rounded-full object-cover"
                />
                <div>
                    <h3 className="text-sm font-bold text-gray-900">
                    User Name{" "}
                    <span className="font-normal text-gray-500">
                        updated profile picture.
                    </span>
                    </h3>
                    <p className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span>4d</span>
                    <span>·</span>
                    <span className="flex items-center gap-1 font-medium text-blue-700">
                        <FiGlobe size={12} />
                        Public
                    </span>
                    </p>
                </div>
                </div>
                <button className="rounded-full p-1 text-gray-500 hover:bg-gray-100">
                <FiMoreHorizontal size={18} />
                </button>
            </header>

            {/* Post image */}
            <img
                src="https://via.placeholder.com/800x500"
                alt="Post"
                className="max-h-125 w-full object-cover"
            />

            {/* Counters */}
            <div className="flex items-center justify-between px-4 py-3 text-xs text-gray-500">
                <span className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-600 text-white">
                    <FiThumbsUp size={12} />
                </span>
                2 likes
                </span>
                <span className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                    <FiRepeat size={12} />0 shares
                </span>
                <span>1 comments</span>
                <button className="font-semibold text-blue-600 transition-all duration-300 hover:text-blue-700 hover:underline">
                    View details
                </button>
                </span>
            </div>

            {/* Action buttons */}
            <div className="grid grid-cols-3 gap-1 border-t border-gray-200 p-1">
                <button className="flex items-center justify-center gap-2 rounded-lg bg-blue-50 py-2 text-sm font-medium text-blue-600 transition-colors hover:bg-blue-100">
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

            {/* Top comment */}
            <section className="m-3 rounded-2xl border border-gray-200 bg-slate-50 p-3">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wide text-gray-500">
                Top comment
                </p>

                <div className="flex items-start gap-2.5">
                <img
                    src="https://via.placeholder.com/60"
                    alt="Commenter avatar"
                    className="h-8 w-8 rounded-full object-cover"
                />
                <div className="flex-1 rounded-2xl bg-white px-3 py-2">
                    <h4 className="text-xs font-bold text-gray-900">Commenter</h4>
                    <p className="text-sm text-gray-700">Comment text here</p>
                </div>
                </div>

                <button className="mt-3 text-xs font-semibold text-blue-600 hover:underline">
                View all comments
                </button>
            </section>
            </article>
        </div>
        </main>
    );
    }