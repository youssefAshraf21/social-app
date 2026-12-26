import { createBrowserRouter, Navigate, RouterProvider } from "react-router"
import Login from "./pages/Auth/Login/Login"
import Regester from "./pages/Auth/Regester/Regester"
import NewsFeed from "./pages/NewsFeed/NewsFeed"
import Profile from "./pages/Profile/Profile"
import NotFound from "./pages/NotFound/NotFound"
import Mainlayout from "./Layout/MainLayout"
import AuthLayout from "./Layout/AuthLayout"
import Notifications from "./pages/Notifications/Notifications"
import AppProtectedRoutes from "./ProtectedRoutes/AppProtectedRoutes"
import Suggestion from "./pages/Suggestion/Suggestion"
import PostDetails from "./pages/PostDetails/PostDetails"
import Setting from "./pages/Setting/Setting"
function App() {


  const router = createBrowserRouter([

    {path:"/auth", element: <AppProtectedRoutes> <AuthLayout /> </AppProtectedRoutes> , children:[
      {index: true , element:<Navigate to={"login"} />},
      {path: "login" , element:<Login />},
      {path: "register" , element:<Regester />},
    ]},

    {path:"", element: <AppProtectedRoutes> <Mainlayout /> </AppProtectedRoutes> , children:[
      { index: true , element: <Navigate to={"/home"} /> },
      {path: "/postdetails/:postId", element:<PostDetails/> },
      {path: "/setting", element: <Setting />},
      {path: "/home" , element:<NewsFeed />},
      {path: "/profile" , element:<Profile />},
      {path: "/notifications" , element:<Notifications />},
      {path: "/suggestion", element: <Suggestion />}
  ]},
      {path: "*" , element:<NotFound />}
  ])
  return (
    <>
        <RouterProvider router={router} />
    </>
  )
}

export default App
