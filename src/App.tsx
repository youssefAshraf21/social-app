import { createBrowserRouter, RouterProvider } from "react-router"
import Login from "./pages/Auth/Login/Login"
import Regester from "./pages/Auth/Regester/Regester"
import NewsFeed from "./pages/NewsFeed/NewsFeed"
import Profile from "./pages/Profile/Profile"
import Natfication from "./pages/Natfication/Natfication"
import NotFound from "./pages/NotFound/NotFound"
import Mainlayout from "./Layout/MainLayout"
import AuthLayout from "./Layout/AuthLayout"

function App() {


  const router = createBrowserRouter([

    {path:"/auth", element: <AuthLayout />, children:[
      {path: "login" , element:<Login />},
      {path: "register" , element:<Regester />},
    ]},

    {path:"", element: <Mainlayout />, children:[
      {path: "/home" , element:<NewsFeed />},
      {path: "/profile" , element:<Profile />},
      {path: "/natfication" , element:<Natfication />}
  ]},
      {path: "*" , element:<NotFound />}
  ])
  return (
    <>
      <div className="font-main">
        <RouterProvider router={router} />
      </div>
    </>
  )
}

export default App
