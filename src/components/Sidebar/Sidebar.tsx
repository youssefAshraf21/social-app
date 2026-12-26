
import { GrDocumentText } from "react-icons/gr";
import { LiaMagicSolid } from "react-icons/lia";
import { TiWorldOutline } from "react-icons/ti";
import { RiBookmarkLine } from "react-icons/ri";

type Props = {
    active: string;
    setActive: (value: "feed" | "myPosts" | "community" | "saved") => void;
};

export default function Sidebar({ active, setActive }: Props) {
    return (
        <div className="grid grid-cols-2 gap-1 rounded-2xl bg-white p-2 shadow-md sm:p-4 md:grid-cols-1">

            <button
                onClick={() => setActive("feed")}
                className={active === "feed"
                    ? "flex min-w-0 items-center justify-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-left font-bold text-blue-700 transition-all duration-300 sm:px-4"
                    : "flex min-w-0 items-center justify-start gap-2 rounded-lg px-3 py-2 text-left font-bold text-gray-700 transition-all duration-300 hover:bg-gray-100 sm:px-4"}
            >
                <GrDocumentText size={18} />
                Feed
            </button>

            <button
                onClick={() => setActive("myPosts")}
                className={active === "myPosts"
                    ? "flex min-w-0 items-center justify-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-left font-bold text-blue-700 transition-all duration-300 sm:px-4"
                    : "flex min-w-0 items-center justify-start gap-2 rounded-lg px-3 py-2 text-left font-bold text-gray-700 transition-all duration-300 hover:bg-gray-100 sm:px-4"}
            >
                <LiaMagicSolid size={18} />
                My posts
            </button>

            <button
                onClick={() => setActive("community")}
                className={active === "community"
                    ? "flex min-w-0 items-center justify-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-left font-bold text-blue-700 transition-all duration-300 sm:px-4"
                    : "flex min-w-0 items-center justify-start gap-2 rounded-lg px-3 py-2 text-left font-bold text-gray-700 transition-all duration-300 hover:bg-gray-100 sm:px-4"}
            >
                <TiWorldOutline size={18} />
                Community
            </button>

            <button
                onClick={() => setActive("saved")}
                className={active === "saved"
                    ? "flex min-w-0 items-center justify-start gap-2 rounded-lg bg-blue-50 px-3 py-2 text-left font-bold text-blue-700 transition-all duration-300 sm:px-4"
                    : "flex min-w-0 items-center justify-start gap-2 rounded-lg px-3 py-2 text-left font-bold text-gray-700 transition-all duration-300 hover:bg-gray-100 sm:px-4"}
            >
                <RiBookmarkLine size={18} />
                Saved
            </button>

        </div>
    );
}
