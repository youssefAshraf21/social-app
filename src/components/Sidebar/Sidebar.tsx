
import { GrDocumentText } from "react-icons/gr";
import { LiaMagicSolid } from "react-icons/lia";
import { TiWorldOutline } from "react-icons/ti";
import { RiBookmarkLine } from "react-icons/ri";

type Props = {
    active: string;
    setActive: (value: "feed" | "myPosts" | "community" | "saved") => void;
};

export default function Sidebar({ active, setActive }: Props) {
    const items = [
        {
            id: "feed" as const,
            label: "Feed",
            icon: <GrDocumentText size={20} />
        },
        {
            id: "myPosts" as const,
            label: "My posts",
            icon: <LiaMagicSolid size={21} />
        },
        {
            id: "community" as const,
            label: "Community",
            icon: <TiWorldOutline size={21} />
        },
        {
            id: "saved" as const,
            label: "Saved",
            icon: <RiBookmarkLine size={21} />
        }
    ];

    return (
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-gray-100 bg-white p-2 shadow-sm sm:p-3 md:sticky md:top-28 md:grid-cols-1 md:gap-1 md:p-4 md:self-start">

            {items.map((item) => (
                <button
                    key={item.id}
                    onClick={() => setActive(item.id)}
                    className={`group flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl px-2 py-3 text-center transition-all duration-200 sm:py-4 md:flex-row md:justify-start md:gap-3 md:px-4 md:py-3 md:text-left ${
                        active === item.id
                            ? "bg-blue-50 font-bold text-blue-700 shadow-sm"
                            : "text-gray-600 hover:bg-gray-100 hover:text-blue-600"
                    }`}
                >
                    <span className={`transition-transform duration-200 group-hover:scale-110 ${
                        active === item.id ? "text-blue-600" : "text-gray-500"
                    }`}>
                        {item.icon}
                    </span>

                    <span className="text-xs font-semibold sm:text-sm md:text-sm">
                        {item.label}
                    </span>
                </button>
            ))}

        </div>
    );
}
