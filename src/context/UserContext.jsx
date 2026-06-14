"use client";

import { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [otherUsers, setOtherUsers] = useState([]);
    const [userMessage, setUserMessage] = useState(null);
    const [isInitializing, setIsInitializing] = useState(true);
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);


    const getOtherUsers = async () => {
        try {
            const res = await fetch("/api/users");
            const data = await res.json();

            if (res.ok) {
                setOtherUsers(data?.users);
                console.log("Other users:", data?.users);
            }
        }
        catch (error) {
            console.error("Error fetching other users:", error);
        }
    };

    useEffect(() => {
        if (!user?._id) return;
        getOtherUsers();
    }, [user]);


    const getUser = async () => {
        try {
            const res = await fetch("/api/me");
            const data = await res.json();

            if (res.ok) {
                setUser(data?.user);
                console.log("Current User data:", data?.user);
            }
            else {
                setUser(null);
            }
        }
        catch (error) {
            console.error("Error fetching user data:", error);
            setUser(null);
        }
    }

    useEffect(() => {
        const init = async () => {
            await getUser();
            setIsInitializing(false);
        };

        init();
    }, []);

    const handleSignUp = async (fullName, email, password) => {
        setIsAuthenticating(true);

        try {
            const response = await fetch("/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name: fullName,
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setUserMessage({
                    type: "error",
                    text: data?.message || "Signup failed",
                });
                return false;
            }

            await getUser();

            setUserMessage({
                type: "success",
                text: data?.message || "Signup successful",
            });

            return true;
        }
        catch (err) {
            console.error("Signup error:", err);
            setUserMessage({
                type: "error",
                text: "Signup failed. Please try again.",
            });

            return false;
        }
        finally {
            setIsAuthenticating(false);
        }
    };

    const handleSignIn = async (email, password) => {
        setIsAuthenticating(true);

        try {
            const response = await fetch("/api/auth/signin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    email,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setUserMessage({
                    type: "error",
                    text: data?.message || "Invalid credentials",
                });
                return false;
            }

            await getUser();

            setUserMessage({
                type: "success",
                text: data?.message || "Signed in successfully!",
            });

            return true;
        }
        catch (err) {
            console.error("SignIn error:", err);
            setUserMessage({
                type: "error",
                text: "Network error. Please try again.",
            });

            return false;
        }
        finally {
            setIsAuthenticating(false);
        }
    };

    const handleSignOut = async () => {
        try {
            const response = await fetch("/api/auth/signout", {
                method: "POST"
            });

            const data = await response.json();

            if (!response.ok) {
                setUserMessage({ type: "error", text: data?.message || "Invalid credentials" });
                return;
            }

            setUser(null);
            setUserMessage({ type: "success", text: data?.message || "Signed out successfully!" });

        } catch (err) {
            console.error("SignOut error:", err);
            setUserMessage({ type: "error", text: "Network error. Please try again." });
        }
    };


    return (
        <UserContext.Provider
            value={{
                getOtherUsers,
                user,
                setUser,
                otherUsers,
                setOtherUsers,
                userMessage,
                setUserMessage,
                isInitializing,
                isAuthenticating,
                getUser,
                handleSignUp,
                handleSignIn,
                handleSignOut,
                selectedUser,
                setSelectedUser,
            }}
        >
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    const context = useContext(UserContext);

    if (!context) {
        throw new Error("useUser must be used within UserProvider");
    }

    return context;
};