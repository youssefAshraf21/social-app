import { Outlet } from "react-router";
import AuthIntro from "../components/AuthIntro/AuthIntro";

export default function AuthLayout() {
    return (
    <>
      <main className="min-h-dvh w-full bg-gray-100 px-4 py-6 sm:px-6 sm:py-10 lg:flex lg:items-center lg:px-10">
        <div className="mx-auto w-full max-w-7xl">
          <div className="block lg:grid lg:items-center lg:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,400px)] xl:grid-cols-[minmax(0,1fr)_minmax(360px,420px)]">
            <div className="mb-8 lg:mb-0">
              <AuthIntro />
            </div>

            <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
              <Outlet />
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
