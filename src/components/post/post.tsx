export default function PostCard() {
  return (
    <article className="w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* 1. Header */}
      <header className="flex items-center gap-3 p-4">
        <img
          src="https://via.placeholder.com/80"
          alt="User avatar"
          className="h-11 w-11 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-gray-900">
            Youssef Ashraf
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <span>@youssef</span>
            <span>•</span>
            <time>2h ago</time>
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
              Public
            </span>
          </div>
        </div>
      </header>

      {/* 2. Post text */}
      <p className="px-4 pb-3 text-sm leading-relaxed text-gray-800">
        Just shipped my first post card component. Feedback is welcome!
      </p>

      {/* 3. Post image */}
      <img
        src="https://via.placeholder.com/800x500"
        alt="Post attachment"
        className="max-h-120 w-full object-cover"
      />

      {/* 4. Counters */}
      <div className="flex items-center justify-between px-4 py-2 text-xs text-gray-500">
        <span>24 likes</span>
        <span className="flex gap-3">
          <span>5 comments</span>
          <span>2 shares</span>
        </span>
      </div>

      {/* 5. Action buttons */}
      <div className="grid grid-cols-3 gap-1 border-t border-gray-200 p-1">
        <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" />
          </svg>
          Like
        </button>
        <button className="flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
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
      <section className="border-t border-gray-200 bg-gray-50 px-4 py-3">
        <div className="flex items-start gap-2.5">
          <img
            src="https://via.placeholder.com/64"
            alt="Commenter avatar"
            className="h-8 w-8 rounded-full object-cover"
          />
          <div className="rounded-2xl bg-gray-100 px-3 py-2">
            <h4 className="text-xs font-semibold text-gray-900">Sara Mohamed</h4>
            <p className="text-sm text-gray-700">
              Looks great! The spacing and the buttons are really clean.
            </p>
          </div>
        </div>

        <button className="mt-3 text-sm font-medium text-gray-600 hover:text-gray-900 hover:underline">
          View all comments
        </button>
      </section>
    </article>
  );
}