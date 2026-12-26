    import { useContext, useState } from "react";
    import { Link } from "react-router";
    import { AlertDialog, Button } from "@heroui/react";
    import { FiEdit, FiTrash2 } from "react-icons/fi";
    import { isAxiosError } from "axios";
    import type { Post } from "../../types/newsfeed";
    import { tokenContext } from "../../context/AuthContext";
    import { userContext } from "../../context/UserContext";
    import { DeleteComment, UpdateComment } from "../../services/commnets.services";
    // Change this path if your comment functions live in another file

    type Props = {
    postId: string;
    comment: NonNullable<Post["topComment"]>;
    onCommentUpdated: (content: string) => void;
    onCommentDeleted: () => void;
    };

    export default function TopComment({ postId, comment, onCommentUpdated, onCommentDeleted }: Props) {
    const { token } = useContext(tokenContext);
    const { user } = useContext(userContext);
    const [isEditing, setIsEditing] = useState(false);
    const [text, setText] = useState("");
    const [isSaving, setIsSaving] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const isMyComment = user?._id === comment.commentCreator._id;

    function startEditing() {
        setText(comment.content ?? "");
        setIsEditing(true);
    }

    async function saveComment() {
        if (!token || isSaving || !text.trim()) return;

        setIsSaving(true);
        try {
        const formData = new FormData();
        formData.append("content", text.trim());
        await UpdateComment(token, postId, comment._id, formData);
        onCommentUpdated(text.trim());
        setIsEditing(false);
        } catch (error) {
        console.log(isAxiosError(error) ? error.response?.data : error);
        } finally {
        setIsSaving(false);
        }
    }

    async function removeComment() {
        if (!token || isDeleting) return;

        setIsDeleting(true);
        try {
        await DeleteComment(token, postId, comment._id);
        setShowDelete(false);
        onCommentDeleted();
        } catch (error) {
        console.log(isAxiosError(error) ? error.response?.data : error);
        } finally {
        setIsDeleting(false);
        }
    }

    return (
        <section className="border-t border-gray-200 bg-gray-50 px-4 py-3">
        <div className="flex items-start gap-2.5">
            <img
            src={comment.commentCreator.photo}
            alt={comment.commentCreator.name}
            className="h-8 w-8 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0 flex-1">
            {isEditing ? (
                <div>
                <textarea
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    rows={2}
                    autoFocus
                    className="w-full resize-none rounded-2xl border border-gray-200 bg-white px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-500"
                />
                <div className="mt-1 flex justify-end gap-2">
                    <Button variant="tertiary" onPress={() => setIsEditing(false)} isDisabled={isSaving}>
                    Cancel
                    </Button>
                    <Button onPress={saveComment} isDisabled={isSaving || !text.trim()}>
                    {isSaving ? "Saving..." : "Save"}
                    </Button>
                </div>
                </div>
            ) : (
                <div className="w-fit max-w-full rounded-2xl bg-gray-100 px-3 py-2">
                <h4 className="text-xs font-semibold text-gray-900">{comment.commentCreator.name}</h4>
                <p className="wrap-break-word text-sm text-gray-700">{comment.content}</p>
                </div>
            )}

            {isMyComment && !isEditing && (
                <div className="mt-1 flex gap-3 px-3 text-xs font-semibold">
                <button type="button" onClick={startEditing} className="flex items-center gap-1 text-gray-500 hover:text-blue-600">
                    <FiEdit /> Edit
                </button>
                <button type="button" onClick={() => setShowDelete(true)} className="flex items-center gap-1 text-gray-500 hover:text-red-500">
                    <FiTrash2 /> Delete
                </button>
                </div>
            )}

            {comment.image && (
                <img
                src={comment.image}
                alt="Comment attachment"
                className="mt-2 max-h-60 w-full max-w-xs rounded-xl border border-gray-200 object-cover"
                />
            )}
            </div>
        </div>

        <Link
            to={`/postdetails/${postId}`}
            className="mt-3 inline-block text-sm font-medium text-main hover:text-gray-900 hover:underline"
        >
            View all comments
        </Link>

        <AlertDialog.Backdrop isOpen={showDelete} onOpenChange={setShowDelete}>
            <AlertDialog.Container>
                <AlertDialog.Dialog className="sm:max-w-100">
                <AlertDialog.CloseTrigger />
                <AlertDialog.Header>
                    <AlertDialog.Icon status="danger" />
                    <AlertDialog.Heading>Delete comment?</AlertDialog.Heading>
                </AlertDialog.Header>
                <AlertDialog.Body>
                    <p>This action cannot be undone.</p>
                </AlertDialog.Body>
                <AlertDialog.Footer>
                    <Button variant="tertiary" onPress={() => setShowDelete(false)}>
                    Cancel
                    </Button>
                    <Button variant="danger" onPress={removeComment} isDisabled={isDeleting}>
                    {isDeleting ? "Deleting..." : "Delete"}
                    </Button>
                </AlertDialog.Footer>
                </AlertDialog.Dialog>
            </AlertDialog.Container>
            </AlertDialog.Backdrop>
        </section>
    );
    }