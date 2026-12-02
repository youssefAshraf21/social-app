import { Outlet } from "react-router";
import AuthIntro from "../components/AuthIntro/AuthIntro";

export default function AuthLayout() {
    return (
    <>
        <main className="min-h-screen flex items-center justify-center bg-gray-100">
    <div className="container mx-auto">
        <div className="grid grid-cols-12 items-center">
            <div className="col-span-8">
                <AuthIntro />
            </div>

            <div className="col-span-4">
                <Outlet />
            </div>
        </div>
    </div>
</main>
    </>
  )
}
