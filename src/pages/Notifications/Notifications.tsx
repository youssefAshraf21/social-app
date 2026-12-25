import { useContext, useEffect, useState } from "react";
import { GetNatification } from "../../services/notification";
import { tokenContext } from "../../context/AuthContext";
import type { Notification } from "../../types/notification";



export default function Notifications() {
  const [notifications , setNotifications] = useState<Notification[]>([])
  const {token} = useContext(tokenContext)




  async function getNotification() {
    const {data} = await GetNatification(token!)
    const finalData = data.data.notifications
    console.log(finalData)
    setNotifications(finalData)  

  }


  useEffect(()=>{
    getNotification()
  },[])
  return (
    <>
      <main className="min-h-screen bg-slate-100 p-4 font-['Cairo',sans-serif]">
      <section className="mx-auto max-w-314 rounded-2xl border border-slate-200 bg-white">
        {/* Header */}
        <header className="border-b border-slate-200 p-5">
          <div className="flex flex-wrap justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Notifications</h1>
              <p className="text-sm text-slate-500">
                Realtime updates for likes, comments, shares, and follows.
              </p>
            </div>
            <button className="self-start rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-400">
              ✓✓ Mark all as read
            </button>
          </div>

          <div className="mt-4 flex gap-2">
            <button className="rounded-full bg-blue-600 px-4 py-1.5 text-sm font-bold text-white">All</button>
            <button className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-bold text-slate-700">Unread</button>
          </div>
        </header>

        <div className="space-y-2 p-4">
          {notifications.map((item) => (
            <div
              key={item._id}
              className={`flex gap-3 rounded-2xl border p-4 ${
                item.isRead ? "border-slate-200" : "border-blue-200 bg-blue-50"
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
                    <span className="text-teal-600">✓ Read</span>
                  ) : (
                    <span className="font-bold text-blue-600">● Unread</span>
                  )}
                </p>
              </div>

              {/* Date */}
              <span className="text-xs text-slate-500">
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
          ))}
        </div>
      </section>
    </main>
    </>
  )
}
