import { Link } from "react-router";
import type { Post } from "../../types/newsfeed";
import { AlertDialog, Button, Dropdown, Label } from "@heroui/react";
import { FiEdit, FiMoreHorizontal, FiTrash2 } from "react-icons/fi";
import { CiBookmark } from "react-icons/ci";
import { useContext, useState } from "react";
import AddComment from "./AddComment";
import { DeletePost, LikeAndUnlikePost, SavePost } from "../../services/post.services";
import { tokenContext } from "../../context/AuthContext";
import { isAxiosError } from "axios";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { userContext } from "../../context/UserContext";
import EditPost from "./EditPost";
import TopComment from "./TopComment";
type Props = {
    post: Post;
    refetchPosts : () => void | Promise<void>;
};

export default function PostCard({ post, refetchPosts }: Props) {
  const [click, setClick] = useState<boolean>(false)
  const {token} = useContext(tokenContext)
  const { user } = useContext(userContext);
  const [isLiking, setIsLiking] = useState<boolean>(false);
  const [likeOverride, setLikeOverride] = useState<{
    postId: string;
    userId: string;
    liked: boolean;
    likesCount: number;
  } | null>(null);
  const[editPost , setEditPost] = useState<boolean>(false)
  const [showDeletePost , setShowDeletePost] = useState<boolean>(false)
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const currentLikeOverride = likeOverride?.postId === post._id && likeOverride.userId === user?._id
    ? likeOverride
    : null;
  const liked = currentLikeOverride?.liked ?? Boolean(user?._id && post.likes.includes(user._id));
  const likesCount = currentLikeOverride?.likesCount ?? post.likesCount;



async function likesOnPost() {
    if (!token || !user?._id || isLiking) return;

    const wasLiked = liked;
    const previousLikesCount = likesCount;
    const previousOverride = likeOverride;
    setLikeOverride({
        postId: post._id,
        userId: user._id,
        liked: !wasLiked,
        likesCount: previousLikesCount + (wasLiked ? -1 : 1),
    });
    setIsLiking(true);

    try {
        await LikeAndUnlikePost(token, post._id);
    } catch (error) {
        setLikeOverride(previousOverride);
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        } else {
            console.log(error);
        }
        return;
    } finally {
        setIsLiking(false);
    }

    try {
        await refetchPosts();
        setLikeOverride(null);
    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        } else {
            console.log(error);
        }
    }
}


async function deletePost(postId: string) {
  if (!token || isDeleting) return;

  setIsDeleting(true);
  try {
    await DeletePost(token, postId);
    setShowDeletePost(false);
    await refetchPosts();
  } catch (error) {
    console.log(isAxiosError(error) ? error.response?.data : error);
  } finally {
    setIsDeleting(false);
  }
}


async function savePost(postId: string) {
    if (!token || isSaving) return;

    setIsSaving(true);

    try {
        const data = await SavePost(token, postId);
        console.log(data);

        await refetchPosts();
    } catch (error) {
        if (isAxiosError(error)) {
            console.log(error.response?.data);
        }
    } finally {
        setIsSaving(false);
    }
}

  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm mb-5">
      {/* 1. Header */}
      <header className="flex items-center justify-between gap-3 p-4">
    {/* Left side: avatar + user info */}
    <div className="flex min-w-0 items-center gap-3">
      <img
        src={post.user.photo}
        alt={post.user.name}
        className="h-11 w-11 shrink-0 rounded-full object-cover"
      />
      <div className="min-w-0">
        <h3 className="truncate text-sm font-semibold text-gray-900">
          {post.user.name}
        </h3>
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-gray-500">
          <span>{post.user.username}</span>
          <span>•</span>
          <time>
            {new Date(post.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </time>
          <span>•</span>
          <span className="flex items-center gap-1">
            {/* Globe icon */}
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
            </svg>
            {post.privacy}
          </span>
        </div>
      </div>
    </div>


    {/* Right side: three dots */}
      <Dropdown>
          <Button aria-label="More options" variant="ghost">
              <FiMoreHorizontal size={20} />
          </Button>

          <Dropdown.Popover className="min-w-0 w-fit rounded-md">
              <Dropdown.Menu className="w-fit">

                  {/* Save Post - Available to everyone */}
                  <Dropdown.Item
                      onAction={() => savePost(post._id)}
                      id="save"
                      textValue="Save Post"
                  >
                      <Label className="flex items-center gap-2 whitespace-nowrap">
                          <CiBookmark />
                          Save Post
                      </Label>
                  </Dropdown.Item>

                  {/* Edit Post - Only the owner */}
                  {user?._id === post.user._id && (
                      <Dropdown.Item
                          onAction={() => setEditPost(true)}
                          id="edit"
                          textValue="Edit Post"
                      >
                          <Label className="flex items-center gap-2 whitespace-nowrap">
                              <FiEdit />
                              Edit Post
                          </Label>
                      </Dropdown.Item>
                  )}

                  {/* Delete Post - Only the owner */}
                  {user?._id === post.user._id && (
                      <Dropdown.Item
                          onAction={() => setShowDeletePost(true)}
                          id="delete"
                          textValue="Delete Post"
                      >
                          <Label className="flex items-center gap-2 whitespace-nowrap text-red-500">
                              <FiTrash2 />
                              Delete Post
                          </Label>
                      </Dropdown.Item>
                  )}
              </Dropdown.Menu>
          </Dropdown.Popover>
      </Dropdown>
  </header>
      {editPost ? (
        <EditPost
          postId={post._id}
          text={post.body}
          close={() => setEditPost(false)}
          refetchPosts={refetchPosts}
        />
      ) : (
        <p className="px-4 pb-3 text-sm text-gray-800">{post.body}</p>
      )}

      {/* 3. Post image */}
      {post.image && (
        <div className="flex justify-center bg-gray-100">
          <img
            src={post.image}
            alt="Post attachment"
            className="max-h-96 w-full object-contain"
          />
        </div>
      )}

 <AlertDialog.Backdrop isOpen={showDeletePost} onOpenChange={setShowDeletePost}>
        <AlertDialog.Container>
          <AlertDialog.Dialog className="sm:max-w-100">
            <AlertDialog.CloseTrigger />
            <AlertDialog.Header>
              <AlertDialog.Icon status="danger" />
              <AlertDialog.Heading>Delete post permanently?</AlertDialog.Heading>
            </AlertDialog.Header>
            <AlertDialog.Body>
              <p>
                This will permanently delete this post. This action cannot be undone.
              </p>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <Button onPress={() => setShowDeletePost(false)} variant="tertiary">
                Cancel
              </Button>
              <Button
                onPress={() => deletePost(post._id)}
                isDisabled={isDeleting}
                variant="danger"
              >
                {isDeleting ? "Deleting..." : "Delete Post"}
              </Button>
            </AlertDialog.Footer>
          </AlertDialog.Dialog>
        </AlertDialog.Container>
      </AlertDialog.Backdrop>


      {/* 4. Counters */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 px-4 py-2 text-[11px] text-gray-500 sm:text-xs">
        <span className="shrink-0">{likesCount} likes</span>
        <span className="flex flex-wrap items-center justify-end gap-x-3 gap-y-1">
          <span>{post.commentsCount} comments</span>
          <span>{post.sharesCount} shares</span>
          <Link to={`/postdetails/${post._id}`} className="text-blue-600  font-semibold hover:text-blue-700 hover:underline transition-all duration-300 ">view details</Link>
        </span>
      </div>
      

      {/* 5. Action buttons */}
      <div className="grid grid-cols-3 gap-1 border-t border-gray-200 p-1">
        <button
          type="button"
          onClick={likesOnPost}
          disabled={isLiking || !user?._id}
          className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-colors hover:bg-gray-100 disabled:opacity-50 ${
            liked ? "text-red-500" : "text-gray-600"
          }`}
        >
          {liked ? <FaHeart size={18} /> : <FaRegHeart size={18} />}
          {isLiking ? "Loading..." : liked ? "Liked" : "Like"}
        </button>
        <button 
        onClick={()=>{
          setClick(!click)
        }}
        className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          Comment
        </button>
        <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" />
          </svg>
          Share
        </button>
      </div>

      {/* 6. Top comment */}
      {post.topComment && (
  <TopComment
    key={post.topComment._id}
    postId={post._id}
    comment={post.topComment}
    refetchPosts={refetchPosts}
  />
)}
      {click && <AddComment postId={post._id} refetchPosts={refetchPosts}/>}
    </article>
  );
}