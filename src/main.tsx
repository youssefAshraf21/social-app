import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { Bounce, ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import AuthContextProvider from './context/AuthContext.tsx'
import UserContextProvider from './context/UserContext.tsx'
import { StrictMode } from 'react'

    const queryClint = new QueryClient()
    createRoot(document.getElementById('root')!).render(
        <StrictMode>
            <QueryClientProvider client={queryClint}>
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
            </QueryClientProvider>
        </StrictMode>
    )