import { useContext, useEffect, useState } from "react";
import PostCard from "../../components/post/post";
import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedSidebar from "../../components/SuggestedSidebar/SuggestedSidebar";
import type { Post } from "../../types/newsfeed";
import { tokenContext } from "../../context/AuthContext";
import { GetAllPost } from "../../services/post.services";
import PostSkeleton from "../../components/PostSkeleton/PostSkeleton";
import CreatPost from "../../components/post/CreatPost";

export default function NewsFeed() {
  const [posts, setPosts] = useState<Post[]>([]);
  const { token } = useContext(tokenContext);
  const [loading, setLoading] = useState<boolean>(true);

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

  useEffect(() => {
    getPosts();
  }, [token]);

  return (
    <main className="container mx-auto mt-4 w-full px-3 sm:px-4">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
        <div className="min-w-0 md:col-span-3 xl:col-span-2">
          <Sidebar />
        </div>
        <div className="min-w-0 space-y-4 md:col-span-9 xl:col-span-7">
          <CreatPost refetchPosts={getPosts}/>
          {loading
            ? <PostSkeleton/>
            : posts.map((post) => <PostCard key={post._id} post={post} refetchPosts={getPosts}  />)}
        </div>

        <div className="min-w-0 py-3 md:col-span-12 xl:col-span-3">
          <SuggestedSidebar />
        </div>
      </div>
    </main>
  );
}