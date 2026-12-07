import Sidebar from "../../components/Sidebar/Sidebar";
import SuggestedSidebar from "../../components/SuggestedSidebar/SuggestedSidebar";

export default function NewsFeed() {
  return (
    <>
      <main className="container mx-auto w-full mt-4 px-4">
        <div className="grid grid-cols-12 gap-4">

        <Sidebar />

          <div className="col-span-7 bg-blue-500 p-4">
            second
          </div>

          <div className="col-span-3 py-3">
            <SuggestedSidebar />
          </div>

        </div>
      </main>
    </>
  ) 
}
