import { useState } from "react"
import axios from 'axios'
import "./login.css"
import {User, Lock} from "@boxicons/react"
import toast from "react-hot-toast"
import {Link, useNavigate} from "react-router-dom"
import {jwtDecode} from "jwt-decode"


const LoginForm = ()=>{ const navigate = useNavigate();
    // Setting the values of email and password from use
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const HandleSubmit = async (e)=>{
        e.preventDefault(); // To prevent site from reloading upon submission

        // Call and post to our api
       try{const apiResponse = await axios.post("http://localhost:5107/api/Auth/Login", {
            email,
            password
            });
            const token = apiResponse.data.token
            console.log("User logged-in succsessfuly")
            localStorage.setItem("authToken", token) // Saves the token in local storage.

            // Decode the token
            const decodedToken = jwtDecode(token);
            const userRole = decodedToken["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
            localStorage.setItem("role", userRole)
            console.log("User-role: "+userRole)
            if(userRole === "Admin"){
                setTimeout(() => {
                    navigate("/adminpage")
                }, 1000);
            }
            navigate("/userpage")
            return toast.success("Successful Log-in");
        }
        catch(err){toast.error("Error: "+ err.message);
            console.error("An error occured: "+ err.message)
        }
    }

    return(
    <div id="formcontainer">
        <form onSubmit={HandleSubmit} >
            <h1>Login</h1>
            <div id="input-box">
                <input required placeholder="Email" type="email" value={email} 
                onChange={(e)=>{setEmail(e.target.value)}} id="emailinput"/>
                <User id="bx-user" pack="filled" width={16} height={20}/>
            </div>
            <div id="input-box">
                <input required placeholder="Password" type="password" value={password} 
                onChange={(e)=>{setPassword(e.target.value)}} id="passwordinput"/>
                <Lock id="bx-user" width={16} height={20} pack="filled"/>
            </div>
            <div id="reset">
                <a href="#">Forgot password?</a>
            </div>
                <button type="submit" id="loginbtn">Login</button>
            <div id="reg-link">
                <p>Don't have an account?  <Link to="/signup">Sign up here</Link></p>
            </div>
        </form>
    </div>
       
    )
}

export default LoginForm