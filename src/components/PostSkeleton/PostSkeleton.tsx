    export default function PostSkeleton() {
    return (
        <article className="w-full animate-pulse overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <header className="flex items-center gap-3 p-4">
            <div className="h-11 w-11 rounded-full bg-gray-200" />
            <div className="space-y-2">
            <div className="h-3 w-32 rounded-lg bg-gray-200" />
            <div className="h-3 w-48 rounded-lg bg-gray-200" />
            </div>
        </header>

        <div className="space-y-2 px-4 pb-3">
            <div className="h-3 w-full rounded-lg bg-gray-200" />
            <div className="h-3 w-4/5 rounded-lg bg-gray-200" />
        </div>

        <div className="h-72 w-full bg-gray-200" />

        <div className="flex items-center justify-between px-4 py-3">
            <div className="h-3 w-16 rounded-lg bg-gray-200" />
            <div className="h-3 w-32 rounded-lg bg-gray-200" />
        </div>

        <div className="grid grid-cols-3 gap-2 border-t border-gray-200 p-2">
            <div className="h-9 rounded-lg bg-gray-200" />
            <div className="h-9 rounded-lg bg-gray-200" />
            <div className="h-9 rounded-lg bg-gray-200" />
        </div>
        </article>
    );
    }