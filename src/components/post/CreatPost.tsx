
import { FiChevronDown, FiGlobe, FiImage, FiSend, FiSmile } from "react-icons/fi";

export default function CreatPost() {
  return (
    <section className="mb-5 w-full rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      {/* Header */}
      <header className="flex items-start gap-3">
        <img
          src="https://placehold.co/88x88"
          alt="George Williams"
          className="h-11 w-11 shrink-0 rounded-full object-cover"
        />
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-slate-900">George Williams</h3>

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
        rows={5}
        aria-label="Post text"
        placeholder="What's on your mind, George?"
        className="mt-3 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-base text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-400 focus:bg-white"
      />

      {/* Footer */}
      <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 pt-3">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <FiImage size={18} className="text-emerald-600" />
            Photo/video
          </button>
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            <FiSmile size={18} className="text-amber-500" />
            Feeling/activity
          </button>
        </div>

        <button
          type="button"
          className="ml-auto flex items-center gap-2 rounded-lg bg-blue-400 px-5 py-2 text-sm font-bold text-white hover:bg-blue-500"
        >
          Post
          <FiSend size={16} />
        </button>
      </footer>
    </section>
  );
}