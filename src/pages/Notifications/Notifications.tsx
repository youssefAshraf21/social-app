
import { useContext, useEffect, useState } from "react";
import { GetNatification, MarkAllAsRead } from "../../services/notification";
import { tokenContext } from "../../context/AuthContext";
import type { Notification } from "../../types/notification";
import { isAxiosError } from "axios";

export default function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const { token } = useContext(tokenContext);
  const [read, setRead] = useState(true);
  const [loading, setLoading] = useState(false);

  async function getNotification() {
    try {
      setLoading(true);

      const { data } = await GetNatification(token!, read);
      setNotifications(data.data.notifications);
    } catch (error) {
      if(isAxiosError(error))
      console.log(error.response);
    } finally {
      setLoading(false);
    }
  }

async function markedAll() {
  try {
    await MarkAllAsRead(token!);
    window.dispatchEvent(new Event("notifications-updated"));

    // Refresh notifications after marking them as read
    await getNotification();

  } catch (error) {
    console.log(error);
  }
}


  useEffect(() => {
    if (token) {
      getNotification();
    }
  }, [token, read]);

  return (
    <main className="min-h-screen bg-slate-100 p-4 font-['Cairo',sans-serif]">
      <section className="mx-auto max-w-314 rounded-2xl border border-slate-200 bg-white">

        {/* Header */}
        <header className="border-b border-slate-200 p-5">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">
                Notifications
              </h1>

              <p className="text-sm text-slate-500">
                Realtime updates for likes, comments, shares, and follows.
              </p>
            </div>

            <button  onClick={markedAll} className="self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-400 hover:bg-blue-400 hover:text-white transition-all duration-300">
              ✓✓ Mark all as read
            </button>
          </div>

          {/* Filters */}
          <div className="mt-4 flex gap-2">
            <button
              onClick={() => setRead(true)}
              className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                read
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All
            </button>

            <button
              onClick={() => setRead(false)}
              className={`rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                !read
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              Unread
            </button>
          </div>
        </header>

        {/* Notifications */}
        <div className="space-y-2 p-4">

          {loading ? (
            <div className="py-16 text-center text-slate-500">
              Loading notifications...
            </div>
          ) : notifications.length === 0 ? (

            /* Empty State */
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <span className="text-3xl font-bold text-green-600">
                  ✓
                </span>
              </div>

              <h2 className="text-lg font-bold text-slate-800">
                You're all caught up!
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                All your notifications have been read.
              </p>
            </div>

          ) : (

            notifications.map((item) => (
              <div
                key={item._id}
                className={`flex gap-3 rounded-2xl border p-4 ${
                  item.isRead
                    ? "border-slate-200"
                    : "border-blue-200 bg-blue-50"
                }`}
              >
                {/* Profile Image */}
                <div className="relative">
                  <img
                    src={item.actor.photo}
                    alt={item.actor.name}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                </div>

                {/* Notification Content */}
                <div className="flex-1 text-sm">
                  <p className="text-slate-800">
                    <b>{item.actor.name}</b>{" "}

                    {item.type === "like_post" && "liked your post"}
                    {item.type === "comment_post" && "commented on your post"}
                    {item.type === "share_post" && "shared your post"}
                    {item.type === "follow_user" && "started following you"}
                  </p>

                  {item.entity?.body && (
                    <p className="mt-1 text-slate-600">
                      {item.entity.body}
                    </p>
                  )}

                  <p className="mt-2 text-xs">
                    {item.isRead ? (
                      <span className="text-teal-600">
                        ✓ Read
                      </span>
                    ) : (
                      <span className="font-bold text-blue-600">
                        ● Unread
                      </span>
                    )}
                  </p>
                </div>

                {/* Date */}
                <span className="text-xs text-slate-500">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))

          )}
        </div>
      </section>
    </main>
  );
}
