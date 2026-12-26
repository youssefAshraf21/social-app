import { Button, Dropdown, Label, Tabs } from "@heroui/react"
import logo from "../../assets/linkedin.png"
import { IoHomeOutline, IoMenuOutline, IoNotificationsOutline, IoPersonOutline, IoSettings } from "react-icons/io5";
import { useLocation, useNavigate } from "react-router";
import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../../context/AuthContext";
import { userContext } from "../../context/UserContext";
import { GetUnReadCount } from "../../services/notification";

export default function Navbar() {
    const { user } = useContext(userContext);
    const {setToken} = useContext(tokenContext)
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const { token } = useContext(tokenContext);
    const [count , setCount] = useState<number>(0)


    function logoutUser() {
        localStorage.removeItem("userToken")
        setToken(null)
        navigate("/auth/login")
    }

    useEffect(() => {
        if (!token) {
            return
        }

        let isActive = true
        const getUnRead = async () => {
            const { data } = await GetUnReadCount(token)
            if (isActive) {
                setCount(data.data.unreadCount)
            }
        }
        const refreshUnreadCount = () => {
            void getUnRead()
        }

        refreshUnreadCount()
        window.addEventListener("notifications-updated", refreshUnreadCount)

        return () => {
            isActive = false
            window.removeEventListener("notifications-updated", refreshUnreadCount)
        }
    }, [token])
return (
    <>
    <nav className="bg-white shadow-md">
        <div className="container mx-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-2 rounded-lg px-3 py-3">
            <div className="nav-logo flex items-center gap-2">
                <img src={logo} alt="logo" width="40" />
                <h2 className="hidden text-xl font-bold sm:block">Route Posts</h2>
            </div>

            {/* On mobile: goes to its own row below. On md and up: sits in the middle */}
            <div className="nav-links order-3 flex w-full min-w-0 justify-center md:order-0 md:w-auto">
                <Tabs selectedKey={pathname} className="w-full max-w-full md:max-w-md">
                    <Tabs.ListContainer className="p-1">
                        <Tabs.List aria-label="Options" className="w-full min-w-0 justify-around">
                            <Tabs.Tab
                                id="/home"
                                aria-label="Feed"
                                className="gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/home")}
                            >
                                <IoHomeOutline size={18} />
                                <span className="sr-only text-sm sm:not-sr-only md:text-base">Feed</span>
                                <Tabs.Indicator />
                            </Tabs.Tab>

                            <Tabs.Tab
                                id="/profile"
                                aria-label="Profile"
                                className="gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/profile")}
                            >
                                <IoPersonOutline size={18} />
                                <span className="sr-only text-sm sm:not-sr-only md:text-base">Profile</span>
                                <Tabs.Indicator />
                            </Tabs.Tab>

                            <Tabs.Tab
                                id="/notifications"
                                aria-label="Notifications"
                                className=" relative gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/notifications")}
                            >
                                <IoNotificationsOutline size={18} />
                                <span className="sr-only text-sm sm:not-sr-only md:text-base">Notifications</span>
                                {token && count > 0 && <span className="absolute right-1 top-0.5 z-10 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">{count}</span>}
                                <Tabs.Indicator />
                            </Tabs.Tab>
                        </Tabs.List>
                    </Tabs.ListContainer>
                </Tabs>
            </div>

            <div className="nav-actions">
                <Dropdown>
                    <Button aria-label="Menu" variant="secondary" className="bg-gray-100 rounded-xl px-3 py-2 hover:bg-gray-200">
                        <div className="flex items-center justify-center gap-2 ">
                            <img src={user?.photo} className="rounded-full" alt="Profile" width="30" />
                            <p className="hidden max-w-32 truncate sm:block">{user?.name}</p>
                            <IoMenuOutline />
                        </div>
                    </Button>
                    <Dropdown.Popover>
                        <Dropdown.Menu>
                        <Dropdown.Item onClick={()=>{navigate("/profile")}} id="new-file" textValue="New file">
                            <Label className="flex items-center gap-2">
                                <IoPersonOutline size={18}/>
                                Profile
                            </Label>
                        </Dropdown.Item>
                        <Dropdown.Item onClick={() => navigate("/setting")} id="copy-link" textValue="Copy link">
                            <Label className="flex items-center gap-2">
                                <IoSettings size={18}/>
                                settings
                            </Label>
                        </Dropdown.Item>
                        <Dropdown.Item onClick={()=>{logoutUser()}} id="delete-file" textValue="Delete file" variant="danger">
                            <Label>
                                Logout
                            </Label>
                        </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown.Popover>
                </Dropdown>
            </div>
        </div>
    </nav>
    </>
)
}