import { useContext } from "react";
import { AuthContext } from "../auth.context.jsx";
import { login, register, logout } from "../services/auth.api";
import { useEffect } from "react";
import { getMe } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext)

    if(!context){
        throw new Error("useAuth must be used inside AuthProvider")
    }

    const { user, setUser, loading, setLoading } = context


    const handleLogin = async ({ email, password }) => {

        setLoading(true)

        try {
            const data = await login({ email, password })

            if (!data) {
                console.log("Login failed")
                return false
            }

            setUser(data.user)

            return true

        } catch (err) {
            console.log(err)
            return false

        } finally {
            setLoading(false)
        }
    }


    const handleRegister = async ({ username, email, password }) => {

        setLoading(true)

        try {
            const data = await register({ username, email, password })

            if (!data) {
                console.log("Register failed")
                return false
            }

            setUser(data.user)

            return true

        } catch (err) {
            console.log(err)
            return false

        } finally {
            setLoading(false)
        }
    }


    const handleLogout = async () => {

        setLoading(true)

        try {
            await logout()

            setUser(null)

            return true

        } catch (err) {
            console.log(err)
            return false

        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
    const getAndSetUser = async () => {
        try {
            const data = await getMe()

            if (data?.user) {
                setUser(data.user)
            } else {
                setUser(null)
            }

        } catch (err) {
            console.log("Auto login failed:", err)
            setUser(null)
        } finally {
            setLoading(false)
        }
    }

    getAndSetUser()
}, [setUser,setLoading])


    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout
    }
}