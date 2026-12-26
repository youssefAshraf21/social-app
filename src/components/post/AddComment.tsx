    import { FiImage, FiSend, FiSmile } from 'react-icons/fi'
import { createComment } from '../../services/commnets.services'
import { isAxiosError } from 'axios'
import { MdCancel } from "react-icons/md";
import { useContext, useRef, useState } from 'react'
import { tokenContext } from '../../context/AuthContext';
import { Spinner } from '@heroui/react';
import { userContext } from '../../context/UserContext';
import EmojiPicker from 'emoji-picker-react';

    export default function AddComment({postId, onCommentAdded}: {postId: string, onCommentAdded: () => void}) {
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

        async function addNewComment(postId : string) {
            if (!token) return;
            const formData = new FormData
            if(userTextInput) {
                formData.append("content", userTextInput)
            }
            if(userImageInput) {
                formData.append("image" , userImageInput)
            }
            setLoading(true)
            try {
                const {data} = await createComment(token,postId, formData)
                if(data.success) {
                    setUserTextInput("")
                    setUserImageInput(undefined)
                    onCommentAdded()
                }
            } catch (error) {
                if(isAxiosError(error))
                    console.log(error);
                    
            }
            finally {
                setLoading(false)
            }
        }




    return (
        <>
        <div className="flex items-start gap-2 bg-slate-50 p-3 sm:gap-3 sm:p-4">
        {/* Avatar */}
        <img
            src={user?.photo}
            alt="George Williams"
            className="h-10 w-10 shrink-0 rounded-full object-cover bg-slate-200"
        />

        {/* Input card */}
        <div className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-100 px-3 pb-3 pt-4 sm:px-5">
            <input
            value={userTextInput}
            onChange={(e)=>{
                setUserTextInput(e.target.value)
            }}
            type="text"
            placeholder={`Comment as ${user?.name}...`}
            className="w-full bg-transparent text-sm text-slate-700 placeholder-slate-500 outline-none"
            />

            {showEmoji && (
                <div className="relative">
                    <EmojiPicker
                        onEmojiClick={(emojiData) => {
                            setUserTextInput(userTextInput + emojiData.emoji);
                            setShowEmoji(false);
                        }}
                        width="100%"
                        height={350}
                    />
                </div>
            )}
            <div className="mt-5 flex items-center justify-between">
            {/* Left actions */}
            <div className="flex items-center gap-4 text-slate-600">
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
                onClick={()=> {
                    setShowEmoji(!showEmoji)
                }}
                type="button" aria-label="Add emoji" className="hover:text-slate-800">
                <FiSmile size={18} />
                </button>
            </div>
            {/* Send button */}
            <button
                onClick={() => {
                    addNewComment(postId)
                }}
                disabled={(!userTextInput.trim() && !userImageInput) || loading}
                type="button"
                aria-label="Send comment"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-500 text-white transition-all duration-300 hover:bg-blue-100 hover:text-blue-600 disabled:cursor-not-allowed disabled:bg-blue-300 disabled:hover:bg-blue-300 disabled:hover:text-white"
                >
                {loading ? <Spinner /> : <FiSend size={16} />}
            </button>
            </div>
            {userImageInput && <div className='relative'>
                <MdCancel
                onClick={()=>{
                    setUserImageInput(undefined)
                }}
                className='absolute top-2 right-2 text-gray-100 hover:text-gray-300 transition-all duration-200' size={30}/>
                <img src={URL.createObjectURL(userImageInput!)} className='w-full h-72 object-cover mt-5 rounded-lg' alt="" />
            </div>}
        </div>
            </div>
        </>
    )
    }
