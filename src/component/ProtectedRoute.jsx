import { Navigate } from "react-router-dom"
import { UserContext } from "../context/ContextData"
import { useContext } from "react"

function ProtectedRoute({children}){
    // let user = localStorage.getItem("user")
    let {user} = useContext(UserContext)
    return(
        <> 
            {
                user ? <>{children}</> : < Navigate to="/login" replace />
            }
        </>
    )
}
export default ProtectedRoute