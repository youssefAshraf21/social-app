    export default function NotFound() {
    return (
        <>
        <div className="flex min-h-screen flex-col bg-[#f0f2f5] font-sans text-[#1c1e21]">
            <main className="flex flex-1 items-center justify-center px-4 py-10">
            <div className="w-full max-w-md rounded-lg bg-white p-8 text-center shadow-md">
                <div className="mx-auto mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[#e7f3ff]">
                <svg
                    className="h-12 w-12 text-[#1877f2]"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <circle cx="11" cy="11" r="7" />
                    <path strokeLinecap="round" d="M21 21l-4.35-4.35M9 9l4 4m0-4l-4 4" />
                </svg>
                </div>

                <h1 className="text-2xl font-bold">This content isn't available right now</h1>
                <p className="mt-3 text-[15px] leading-5 text-[#65676b]">
                When this happens, it's usually because the owner only shared it with a small
                group of people, changed who can see it, or it's been deleted.
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
                <a
                    href="/"
                    className="rounded-md bg-[#1877f2] px-6 py-2.5 text-[15px] font-semibold text-white hover:bg-[#166fe5]"
                >
                    Go to News Feed
                </a>
                <a
                    href="/help"
                    className="rounded-md bg-[#e4e6eb] px-6 py-2.5 text-[15px] font-semibold text-[#050505] hover:bg-[#d8dadf]"
                >
                    Visit Help Centre
                </a>
                </div>
            </div>
            </main>

            <footer className="px-4 pb-6 text-center text-xs text-[#65676b]">
            <p>English (US) · العربية · Français · Español · Deutsch</p>
            <p className="mt-2">Meta © 2026</p>
            </footer>
        </div>
        </>
    )
    }