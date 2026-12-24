    import { useContext, useRef, useState } from "react";
    import { tokenContext } from "../../context/AuthContext";
    import { UpdatePost } from "../../services/post.services";
    import { isAxiosError } from "axios";
    import EmojiPicker from "emoji-picker-react";
    import { FiImage, FiSend, FiSmile } from "react-icons/fi";
    import { Spinner } from "@heroui/react";

    type Props = {
    postId: string;
    text?: string;
    close: () => void;
    refetchPosts?: () => void;
    };

    export default function EditPost({ postId, text, close, refetchPosts }: Props) {
    const { token } = useContext(tokenContext);
    const [userTextInput, setUserTextInput] = useState(text || "");
    const [userImageInput, setUserImageInput] = useState<File>();
    const [loading, setLoading] = useState(false);
    const [showEmoji, setShowEmoji] = useState(false);
    const imageInput = useRef<HTMLInputElement>(null);

    function getImageUrl() {
        setUserImageInput(imageInput.current?.files?.[0]);
    }

    async function editPost() {
        if (!token) return;

        const formData = new FormData();
        if (userTextInput.trim()) formData.append("body", userTextInput);
        if (userImageInput) formData.append("image", userImageInput);

        setLoading(true);
        try {
        await UpdatePost(token, postId, formData);
        refetchPosts?.();
        close();
        } catch (error) {
        if (isAxiosError(error)) console.log(error.response?.data);
        } finally {
        setLoading(false);
        }
    }

    const toolClass =
        "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100";

    return (
        <section className="mx-4 mb-4 rounded-xl border border-blue-200 bg-blue-50/40 p-3">
        <h4 className="mb-2 text-sm font-semibold text-slate-900">Edit post</h4>

        <textarea
            value={userTextInput}
            onChange={(e) => setUserTextInput(e.target.value)}
            rows={4}
            aria-label="Post text"
            placeholder="Write your new text..."
            className="w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
        />

        {userImageInput && (
            <p className="mt-2 truncate rounded-lg border border-dashed border-slate-300 bg-white px-3 py-2 text-xs text-slate-600">
            {userImageInput.name}
            </p>
        )}

        {showEmoji && (
            <div className="mt-2 w-full">
            <EmojiPicker
                onEmojiClick={(emojiData) => {
                setUserTextInput((prev) => prev + emojiData.emoji);
                setShowEmoji(false);
                }}
                width="100%"
                height={350}
            />
            </div>
        )}

        <footer className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1">
            <input
                type="file"
                accept="image/*"
                hidden
                ref={imageInput}
                onChange={getImageUrl}
            />
            <button type="button" onClick={() => imageInput.current?.click()} className={toolClass}>
                <FiImage size={18} className="text-emerald-600" />
                Photo
            </button>
            <button type="button" onClick={() => setShowEmoji(!showEmoji)} className={toolClass}>
                <FiSmile size={18} className="text-amber-500" />
                Emoji
            </button>
            </div>

            <div className="ml-auto flex items-center gap-2">
            <button
                type="button"
                onClick={close}
                disabled={loading}
                className="rounded-lg px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-200 disabled:opacity-50"
            >
                Cancel
            </button>

            <button
                type="button"
                onClick={editPost}
                disabled={loading || (!userTextInput.trim() && !userImageInput)}
                className="flex items-center gap-2 rounded-lg bg-blue-500 px-5 py-2 text-sm font-bold text-white transition-colors hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
                {loading ? (
                <>
                    <Spinner size="sm" color="current" />
                    Saving...
                </>
                ) : (
                <>
                    Save
                    <FiSend size={16} />
                </>
                )}
            </button>
            </div>
        </footer>
        </section>
    );
    }