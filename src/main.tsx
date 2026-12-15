import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { Bounce, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AuthContextProvider from './context/AuthContext.tsx'
import UserContextProvider from './context/UserContext.tsx'

    createRoot(document.getElementById('root')!).render(
    <>
        <AuthContextProvider>
            <UserContextProvider>
                <App />
                <ToastContainer
                position="top-center"
                autoClose={2000}
                theme="light"
                transition={Bounce}
                pauseOnHover
                draggable
                />
            </UserContextProvider>
        </AuthContextProvider>
    </>
    )