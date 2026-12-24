
    import { useContext, useRef, useState } from "react";
import { FiChevronDown, FiGlobe, FiImage, FiSend, FiSmile } from "react-icons/fi";
import { tokenContext } from "../../context/AuthContext";
import { userContext } from "../../context/UserContext";
import { CreateNewPost } from "../../services/post.services";
import { isAxiosError } from "axios";
import { MdCancel } from "react-icons/md";
import EmojiPicker from "emoji-picker-react";
import { Spinner } from "@heroui/react";

    export default function CreatPost({ refetchPosts}: {refetchPosts : ()=> void}) {


        const {token} = useContext(tokenContext)
        const { user } = useContext(userContext);

        const [userTextInput, setUserTextInput] = useState<string | "">("")
        const [userImageInput, setUserImageInput] = useState<File>()
        const [loading , setLoading] = useState<boolean>(false)
        const imageInput = useRef<HTMLInputElement>(null)
        const [showEmoji , setShowEmoji] = useState<boolean>(false)
        

        function getImageUrl() {
            const imageFile = imageInput.current?.files![0]
            setUserImageInput(imageFile) 
        }

        async function addPost() {
            if (!token) return;
            const formData = new FormData
            if(userTextInput) {
                formData.append("body", userTextInput)
            }
            if(userImageInput) {
                formData.append("image" , userImageInput)
            }
            setLoading(true)
            try {
                const response = await CreateNewPost(token, formData);

                if (response.success) {
                    setUserTextInput("");
                    setUserImageInput(undefined);
                    refetchPosts();
                }
            } catch (error) {
                if(isAxiosError(error))
                    console.log(error.response);
                    
            }
            finally {
                setLoading(false)
            }
        }



    return (
        <section className="mb-5 w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
        {/* Header */}
        <header className="flex items-start gap-3">
            <img
            src={user?.photo}
            alt={user?.name}
            className="h-11 w-11 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0">
            <h3 className="truncate text-base font-bold text-slate-900">{user?.name}</h3>

            <label className="relative mt-1 inline-flex items-center rounded-full bg-slate-100 text-slate-700">
                <FiGlobe size={13} className="pointer-events-none absolute left-3" />
                <select
                aria-label="Post privacy"
                defaultValue="public"
                className="cursor-pointer appearance-none bg-transparent py-1.5 pr-9 pl-8 text-xs font-medium outline-none"
                >
                <option value="public">Public</option>
                <option value="friends">Friends</option>
                <option value="only-me">Only me</option>
                </select>
                <FiChevronDown size={15} className="pointer-events-none absolute right-3" />
            </label>
            </div>
        </header>

        {/* Text area */}
        <textarea
        value={userTextInput}
        onChange={(e)=> {
            setUserTextInput(e.target.value)
        }}
            rows={5}
            aria-label="Post text"
            placeholder="What's on your mind, George?"
            className="mt-3 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:bg-white"
        />
        {showEmoji && (
            <div className="mt-2 w-full">
                <EmojiPicker
                    onEmojiClick={(emojiData) => {
                        setUserTextInput(prev => prev + emojiData.emoji);
                        setShowEmoji(false);
                    }}
                    width="100%"
                    height={350}
                />
            </div>
        )}

        {/* Footer */}
        <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
            <div className="flex flex-wrap items-center gap-1">
            <button
                onClick={()=>{
                    imageInput.current?.click()
                }}
                type="button" aria-label="Add image" className="hover:text-slate-800">
                <input type='file' hidden
                ref={imageInput}
                onChange={getImageUrl}
                />
                <FiImage size={18} />
                </button>
            <button
                onClick={() => setShowEmoji(!showEmoji)}
                type="button"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
                <FiSmile size={18} className="text-amber-500" />
                Feeling/activity
            </button>
            </div>

            <button
                onClick={addPost}
                disabled={loading || (!userTextInput.trim() && !userImageInput)}
                type="button"
                className={`ml-auto flex items-center gap-2 rounded-lg px-5 py-2 text-sm font-bold text-white transition-all duration-300
                    ${loading
                        ? "cursor-not-allowed bg-blue-300 opacity-70"
                        : "bg-blue-400 hover:bg-blue-500"
                    }
                    disabled:cursor-not-allowed`}
            >
                {loading ? (
                    <>
                        <Spinner size="sm" color="current" />
                        Posting...
                    </>
                ) : (
                    <>
                        Post
                        <FiSend size={16} />
                    </>
                )}
            </button>
            
        </footer>
        {userImageInput && <div className='relative'>
                <MdCancel
                onClick={()=>{
                    setUserImageInput(undefined)
                }}
                className='absolute top-2 right-2 text-gray-100 hover:text-gray-300 transition-all duration-200' size={30}/>
                <img src={URL.createObjectURL(userImageInput!)} className='w-full h-72 object-cover mt-5 rounded-lg' alt="" />
            </div>
            }
        </section>
    );
    }