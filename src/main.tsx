import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { Bounce, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AuthContextProvider from './context/AuthContext.tsx'

    createRoot(document.getElementById('root')!).render(
    <>
        <AuthContextProvider>
            <App />
        <ToastContainer
        position="top-center"
        autoClose={2000}
        theme="light"
        transition={Bounce}
        pauseOnHover
        draggable
        />
        </AuthContextProvider>
    </>
    )