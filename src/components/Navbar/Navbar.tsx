
import { Button, Dropdown, Label, Tabs } from "@heroui/react";
import logo from "../../assets/logo.png";
import {
    IoHomeOutline,
    IoMenuOutline,
    IoNotificationsOutline,
    IoPersonOutline,
    IoSettings
} from "react-icons/io5";
import {  useLocation, useNavigate } from "react-router";
import { useContext, useEffect, useState } from "react";
import { tokenContext } from "../../context/AuthContext";
import { userContext } from "../../context/UserContext";
import { GetUnReadCount } from "../../services/notification";

export default function Navbar() {
    const { user } = useContext(userContext);
    const { setToken, token } = useContext(tokenContext);

    const navigate = useNavigate();
    const { pathname } = useLocation();

    const [count, setCount] = useState<number>(0);

    function logoutUser() {
        localStorage.removeItem("userToken");
        setToken(null);
        navigate("/auth/login");
    }

    useEffect(() => {
        if (!token) {
            setCount(0);
            return;
        }

        let isActive = true;

        async function getUnRead() {
            try {
                const { data } = await GetUnReadCount(token!);

                if (isActive) {
                    setCount(data.data.unreadCount);
                }
            } catch (error) {
                console.log(error);
            }
        }

        function refreshUnreadCount() {
            void getUnRead();
        }

        refreshUnreadCount();

        window.addEventListener("notifications-updated", refreshUnreadCount);

        return () => {
            isActive = false;
            window.removeEventListener("notifications-updated", refreshUnreadCount);
        };
    }, [token]);

    return (
        <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 shadow-sm backdrop-blur-md">

            <div className="container mx-auto px-3 sm:px-4">

                {/* Top Row */}
                <div className="flex h-14 items-center justify-between sm:h-16">

                    {/* Logo */}
                    <div
                        onClick={() => {
                                navigate("/home");
                                window.scrollTo({
                                top: 0,
                                behavior: "smooth"
                            });
                        }}
                        className="flex cursor-pointer items-center gap-1.5"
                        >
                            <img
                            src={logo}
                            alt="Route Posts"
                            className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                        />

                        <h2 className="text-lg font-extrabold tracking-tight text-gray-900 sm:text-xl">
                            Route Posts
                        </h2>
                    </div>
                    

                    {/* Desktop Navigation */}
                    <div className="hidden md:block">
                        <Tabs selectedKey={pathname}>
                            <Tabs.ListContainer className="p-1">
                                <Tabs.List aria-label="Navigation" className="gap-1">

                                    <Tabs.Tab
                                        id="/home"
                                        onClick={() => navigate("/home")}
                                        className="gap-2 rounded-xl px-4 font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:text-main"
                                    >
                                        <IoHomeOutline size={19} />
                                        Feed
                                        <Tabs.Indicator />
                                    </Tabs.Tab>

                                    <Tabs.Tab
                                        id="/profile"
                                        onClick={() => navigate("/profile")}
                                        className="gap-2 rounded-xl px-4 font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:text-main"
                                    >
                                        <IoPersonOutline size={19} />
                                        Profile
                                        <Tabs.Indicator />
                                    </Tabs.Tab>

                                    <Tabs.Tab
                                        id="/notifications"
                                        onClick={() => navigate("/notifications")}
                                        className="relative gap-2 rounded-xl px-4 font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:text-main"
                                    >
                                        <IoNotificationsOutline size={19} />
                                        Notifications

                                        {token && count > 0 && (
                                            <span className="absolute right-0 top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                                                {count}
                                            </span>
                                        )}

                                        <Tabs.Indicator />
                                    </Tabs.Tab>

                                </Tabs.List>
                            </Tabs.ListContainer>
                        </Tabs>
                    </div>

                    {/* User Menu */}
                    <Dropdown>
                        <Button
                            aria-label="User menu"
                            variant="secondary"
                            className="rounded-xl bg-gray-100 px-2 py-2 transition hover:bg-gray-200 sm:px-3"
                        >
                            <div className="flex items-center gap-2">
                                <img
                                    src={user?.photo}
                                    className="h-8 w-8 rounded-full border border-gray-200 object-cover"
                                    alt="Profile"
                                />

                                <p className="hidden max-w-28 truncate text-sm font-semibold sm:block">
                                    {user?.name}
                                </p>

                                <IoMenuOutline size={20} />
                            </div>
                        </Button>

                        <Dropdown.Popover>
                            <Dropdown.Menu>

                                <Dropdown.Item
                                    onClick={() => navigate("/profile")}
                                    id="profile"
                                    textValue="Profile"
                                >
                                    <Label className="flex items-center gap-2">
                                        <IoPersonOutline size={18} />
                                        Profile
                                    </Label>
                                </Dropdown.Item>

                                <Dropdown.Item
                                    onClick={() => navigate("/setting")}
                                    id="settings"
                                    textValue="Settings"
                                >
                                    <Label className="flex items-center gap-2">
                                        <IoSettings size={18} />
                                        Settings
                                    </Label>
                                </Dropdown.Item>

                                <Dropdown.Item
                                    onClick={logoutUser}
                                    id="logout"
                                    textValue="Logout"
                                    variant="danger"
                                >
                                    Logout
                                </Dropdown.Item>

                            </Dropdown.Menu>
                        </Dropdown.Popover>
                    </Dropdown>

                </div>

                {/* Mobile Navigation */}
                <div className="border-t border-gray-100 py-2 md:hidden">

                    <Tabs selectedKey={pathname} className="w-full">
                        <Tabs.ListContainer className="w-full">
                            <Tabs.List
                                aria-label="Mobile navigation"
                                className="grid w-full grid-cols-3 gap-2"
                            >

                                <Tabs.Tab
                                    id="/home"
                                    onClick={() => navigate("/home")}
                                    className="flex flex-col gap-1 rounded-xl py-2 text-xs font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-main"
                                >
                                    <IoHomeOutline size={20} />
                                    Feed
                                    <Tabs.Indicator />
                                </Tabs.Tab>

                                <Tabs.Tab
                                    id="/profile"
                                    onClick={() => navigate("/profile")}
                                    className="flex flex-col gap-1 rounded-xl py-2 text-xs font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-main"
                                >
                                    <IoPersonOutline size={20} />
                                    Profile
                                    <Tabs.Indicator />
                                </Tabs.Tab>

                                <Tabs.Tab
                                    id="/notifications"
                                    onClick={() => navigate("/notifications")}
                                    className="relative flex flex-col gap-1 rounded-xl py-2 text-xs font-semibold text-gray-500 transition hover:bg-gray-100 data-[selected=true]:bg-blue-50 data-[selected=true]:text-main"
                                >
                                    <IoNotificationsOutline size={20} />
                                    Notifications

                                    {token && count > 0 && (
                                        <span className="absolute right-[25%] top-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                                            {count}
                                        </span>
                                    )}

                                    <Tabs.Indicator />
                                </Tabs.Tab>

                            </Tabs.List>
                        </Tabs.ListContainer>
                    </Tabs>

                </div>

            </div>
        </nav>
    );
}
