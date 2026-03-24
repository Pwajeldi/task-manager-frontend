import { Navigate } from "react-router-dom"

const SecureRoute = ({children, allowedRole})=>{
    const token = localStorage.getItem("authToken")
    const currentRole = localStorage.getItem("role")

    if(!token){
      return <Navigate to="/login"/>
    }
    if(allowedRole && currentRole !== allowedRole){
      return <Navigate to="/login"/>
    }
    return children;
  }

  export default SecureRoute