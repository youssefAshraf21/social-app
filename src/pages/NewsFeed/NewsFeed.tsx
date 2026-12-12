import { useContext, useEffect, useState } from "react";
import PostCard from "../../components/post/post";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedSidebar from "../../components/SuggestedSidebar/SuggestedSidebar";
import type { Post } from "../../types/newsfeed";
import { tokenContext } from "../../context/AuthContext";
import { GetAllPost } from "../../services/post.services";
import PostSkeleton from "../../components/PostSkeleton/PostSkeleton";
import PostDetails from "../PostDetails/PostDetails";

export default function NewsFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const { token } = useContext(tokenContext);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getPosts() {
      try {
        const data = await GetAllPost(token!);
        setPosts(data.data.data.posts);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    getPosts();
  }, [token]);

  return (
    <main className="container mx-auto w-full mt-4 px-4">
      <div className="grid grid-cols-12 gap-4">
        <div className="col-span-2">
          <Sidebar />
        </div>
        <div className="col-span-7 space-y-4">
          <PostDetails/>
          {loading
            ? <PostSkeleton/>
            : posts.map((post) => <PostCard key={post._id} post={post} />)}
        </div>

        <div className="col-span-3 py-3">
          <SuggestedSidebar />
        </div>
      </div>
    </main>
  );
}