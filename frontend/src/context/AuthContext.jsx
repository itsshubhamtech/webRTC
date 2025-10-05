import { createContext, useContext } from "react";
import React from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';

export const AuthContext = createContext({});

const client = axios.create({
    baseURL: "http://localhost:8000"
})

export const AuthProvider = ({ children }) => {
    const authContext = useContext(AuthContext);

    let [userData, setUserData] = React.useState(authContext);

    let router = useNavigate();

    let handleRegister = async (name, username, password) => {
        try {
            let request = await client.post("/register", {
                name: name,
                username: username,
                password: password
            });

            if (request.status === 200) {
                return request.data.message;
            }
        }
        catch (e) {
            throw e;
        }
    }

    let handleLogin = async (username, password) => {
        try{
            let request = await client.post("login" , {
                username:username,
                password:password
            });

            if(request.status === 200){
                let token = request.data.token;
                localStorage.setItem("token", token);
                router("/home");
            }
        }
        catch(e) {
            throw e;
        }
    }

    

    let data = {
        userData, setUserData, handleRegister, handleLogin
    }

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    )

}