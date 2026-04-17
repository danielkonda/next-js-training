'use client'
import { useEffect, useRef, useState, type MouseEvent } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { useTitle } from "@/hooks/useTitle";

function LoginPage() {

    "use no memo";

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const usernameInputRef = useRef<HTMLInputElement>(null);
    //const navigate = useNavigate();
    const router = useRouter();
    const dispatch = useDispatch();
    useTitle("Login");

    useEffect(() => {
        console.log("LoginPage mounted...");
        usernameInputRef.current?.focus();
        //document.title = document.title + " - Login";

        //invoked on unmount
        return () => {
            console.log("LoginPage unmounted...");
        }
    }, [])

    async function login(event : MouseEvent<HTMLButtonElement>) {
        event.preventDefault();
        //usernameInputRef.current?.focus();
        if(username && password) {
            //validate
            try {
                const url = "http://localhost:9000/login";
                const response = await axios.post(url, {name: username, password});
                console.log("success", response);
                setMessage("");
                dispatch({type: "login", payload: {isAuthenticated: true, username, accessToken: response.data.accessToken, refreshToken: response.data.refreshToken}});
                router.push("/");
            } catch (error) {
                //console.log("Error during login: ", error);
                setMessage("Invalid username or password");
                dispatch({type: "logout"});
            }
        }
        else {
            setMessage("Please enter both username and password");
        }
    }

    return (
        <div>
            <h3>Login</h3>
            {message ? <div className="alert alert-warning">{message}</div> : null}
            <form>
                <div className="form-group">
                    <label htmlFor="username">UserName:</label>
                    <input type="text" name="username" className="form-control" placeholder="UserName" 
                    value = {username} onChange={(e) => setUsername(e.target.value)}
                    ref = {usernameInputRef}
                    //autoFocus
                    />
                </div>
                 <div className="form-group">
                    <label htmlFor="password">Password:</label>
                    <input type="password" name="password" className="form-control" placeholder="Password" 
                    value = {password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <br/>
                <button className="btn btn-success" onClick={login}> Login </button>
            </form>
        </div>
    )
}

export default LoginPage;