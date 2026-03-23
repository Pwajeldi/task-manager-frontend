import { useState } from "react"
import axios from 'axios'
import "./login.css"


const LoginForm = ()=>{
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
        }
        catch(err){alert("Error: "+ err.message);
            console.error("An error occured: "+ err.message)
        }
    }

    return(
    <div id="logindiv">
        <form onSubmit={HandleSubmit} id="formdiv">
            <div id="emailform">
                <label>Email Address:</label>
                <input required placeholder="Email" type="email" value={email} 
                onChange={(e)=>{setEmail(e.target.value)}} id="emailinput"/>
            </div>
            <div id="loginpassword">
                <label>Password:</label>
                <input required placeholder="Password" type="password" value={password} 
                onChange={(e)=>{setPassword(e.target.value)}} id="passwordinput"/>
            </div>
            <div id="submitdiv">
                <button type="submit" id="submitbutton">Login</button>
            </div>
        </form>
    </div>
       
    )
}

export default LoginForm