import { useState } from "react"
import axios from 'axios'
import "./SignUp.css"
import {User, Lock, Edit} from "@boxicons/react"
import toast, {Toaster} from "react-hot-toast"
import {Link, useNavigate} from "react-router-dom"


const SignUpForm = ()=> {
    const navigate = useNavigate()

    const [firstname, setFirstname] = useState("")
    const [lastname, setLastname] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")

    const HandleSubmit = async (e)=>{e.preventDefault();
        if(password !== confirmPassword){
            console.error("Password does not match")
            return toast.error("Passwords don't match")
        }

       try{const response = await axios.post("http://localhost:5107/api/Auth/Register", {
            email,
            password,
            confirmPassword,
            firstname,
            lastname
            });
            if(response.status == 200 || response.status == 201)
            console.log("New registration confirmed")
            toast.success("Account Created!! Redirecting to login")
            setTimeout(() => {
                navigate("/login")
            }, 3000);
            
        }
        catch(err){
            const message = err.response?.data?.message;
            console.error("Error"+ message)
            return toast.error("Please try again: "+ message)
        }
    }

    
    return(
    <div id="formcontainer">
        <form onSubmit={HandleSubmit} >
            <h1>Sign-Up</h1>
            <div id="input-box">
                <input type="text" required placeholder="Firstname" value={firstname} 
                onChange={(e)=>{setFirstname(e.target.value)}}/>
                <Edit id="bx-user" width={16} height={20}/>
            </div>
            <div id="input-box">
                <input type="text" required placeholder="Lastname" value={lastname} 
                onChange={(e)=>{setLastname(e.target.value)}}/>
                <Edit id="bx-user" width={16} height={20}/>
            </div>
            <div id="input-box">
                <input required placeholder="Email" type="email" value={email} 
                onChange={(e)=>{setEmail(e.target.value)}} id="emailinput"/>
                <User id="bx-user"  width={16} height={20}/>
            </div>
            <div id="input-box">
                <input required placeholder="Password" type="password" value={password} 
                onChange={(e)=>{setPassword(e.target.value)}} id="passwordinput"/>
                <Lock id="bx-user" width={16} height={20} />
            </div>
            <div id="input-box">
                <input required placeholder="Confirm Password" type="password" value={confirmPassword} 
                onChange={(e)=>{setConfirmPassword(e.target.value)}} id="passwordinput"/>
                <Lock id="bx-user" width={16} height={20} />
            </div>
            <div><br/></div>
                <button type="submit" id="loginbtn">Register</button>
            <div id="reg-link">
                <p>Have an account?  <Link to="/login">Login</Link></p>
            </div>
            
        </form>
    </div>
       
    )
}

export default SignUpForm