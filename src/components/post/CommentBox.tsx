    import { FiImage, FiSmile, FiSend } from "react-icons/fi";

    // Replace with your own avatar image
    const AVATAR_SRC = "/avatar.png";

    export default function CommentBox() {
    return (
        <div className="flex items-start gap-2 bg-slate-50 p-3 sm:gap-3 sm:p-4">
        {/* Avatar */}
        <img
            src={AVATAR_SRC}
            alt="George Williams"
            className="h-10 w-10 shrink-0 rounded-full object-cover bg-slate-200"
        />

        {/* Input card */}
        <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-100 px-3 pb-3 pt-4 sm:px-5">
            <input
            type="text"
            placeholder="Comment as George Williams..."
            className="w-full bg-transparent text-sm text-slate-700 placeholder-slate-500 outline-none"
            />

            <div className="mt-5 flex items-center justify-between">
            {/* Left actions */}
            <div className="flex items-center gap-4 text-slate-600">
                <button type="button" aria-label="Add image" className="hover:text-slate-800">
                <FiImage size={18} />
                </button>
                <button type="button" aria-label="Add emoji" className="hover:text-slate-800">
                <FiSmile size={18} />
                </button>
            </div>

            {/* Send button */}
            <button
                type="button"
                aria-label="Send comment"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-300 text-white"
            >
                <FiSend size={16} />
            </button>
            </div>
        </div>
        </div>
    );
    }
