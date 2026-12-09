import { Button, Dropdown, Label, Tabs } from "@heroui/react"
import logo from "../../assets/linkedin.png"
import profileImage from "../../assets/profile.png"
import { IoHomeOutline, IoMenuOutline, IoNotificationsOutline, IoPersonOutline, IoSettings } from "react-icons/io5";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { tokenContext } from "../../context/AuthContext";

export default function Navbar() {

    const {setToken} = useContext(tokenContext)
    const navigate = useNavigate();


    function logoutUser() {
        localStorage.removeItem("userToken")
        setToken(null)
        navigate("/auth/login")
    }


  return (
    <>
      <nav className="bg-white shadow-md">
        <div className="container mx-auto flex items-center justify-between py-3 px-3 rounded-lg">
            <div className="nav-logo flex items-center gap-2">
                <img src={logo} alt="logo" width="40" />
                <h2 className="text-xl font-bold">Route Posts</h2>
            </div>
            <div className="nav-links">
                <Tabs className="w-full max-w-md">
                    <Tabs.ListContainer className="p-1">
                        <Tabs.List aria-label="Options">
                            <Tabs.Tab
                                id="overview"
                                className="gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/home")}
                            >
                                <IoHomeOutline size={18} />
                                Feed
                                <Tabs.Indicator />
                            </Tabs.Tab>

                            <Tabs.Tab
                                id="analytics"
                                className="gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/profile")}
                            >
                                <IoPersonOutline size={18} />
                                Profile
                                <Tabs.Indicator />
                            </Tabs.Tab>

                            <Tabs.Tab
                                id="reports"
                                className="gap-1 font-bold text-gray-500 hover:bg-gray-100 hover:text-main data-[selected=true]:text-main transition-all"
                                onClick={() => navigate("/notifications")}
                            >
                                <IoNotificationsOutline size={18} />
                                Notifications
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
                            <img src={profileImage} alt="Profile" width="30" />
                            <p>Youssef Ashraf</p>
                            <IoMenuOutline />
                        </div>
                    </Button>
                    <Dropdown.Popover>
                        <Dropdown.Menu>
                        <Dropdown.Item id="new-file" textValue="New file">
                            <Label className="flex items-center gap-2">
                                <IoPersonOutline size={18}/>
                                Profile
                            </Label>
                        </Dropdown.Item>
                        <Dropdown.Item id="copy-link" textValue="Copy link">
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
