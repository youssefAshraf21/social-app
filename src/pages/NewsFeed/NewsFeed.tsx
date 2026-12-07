import { Button } from "@heroui/react";
import { GrDocumentText } from "react-icons/gr";
import Sidebar from "../../components/Sidebar/Sidebar";

export default function NewsFeed() {
  return (
    <>
      <main className="container mx-auto w-full mt-4 px-4">
        <div className="grid grid-cols-12 gap-4">

        <Sidebar />

          <div className="col-span-8 bg-blue-500 p-4">
            second
          </div>

          <div className="col-span-2 bg-green-500 p-4">
            third
          </div>

        </div>
      </main>
    </>
  ) 
}
