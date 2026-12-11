import axios from "axios"
import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../context/ContextData"

function Login() {
    let [email, setEmail] = useState("")
    let [password, setPassword] = useState("")
    let nav = useNavigate()
    let{loginUser} = useContext(UserContext)
    let handleSubmit = async (e) => {
        e.preventDefault()
        try {
            let resp = await axios.post('https://api-bdti.onrender.com/login', { email, password })
            console.log(resp)
            if (resp.status == 200) {
                alert("Welcome back!! Login successful.")
                // localStorage.setItem("user", resp.data.patient.email)
                loginUser(resp.data.patient.email)
                nav("/")
            }
        }
        catch (error) {
            console.error(error)
        }
    }
    return (
        <div className="container">
            <form onSubmit={handleSubmit}>
                <h1 style={{ marginBottom: "15px", textAlign: "center" }}>Login Details</h1>
                <input type="email" id="email" placeholder="Enter your Email" onChange={(e) => { setEmail(e.target.value) }} /> <br /> <br />
                <input type="password" id="password" placeholder="Enter your Password" onChange={(e) => { setPassword(e.target.value) }} /> <br /> <br />
                <input type="submit" style={{
                    width: "100%", 
                    backgroundColor: "#0F766E",
                    color: "white", 
                    border: "none", 
                    fontWeight: "bold", 
                    cursor: "pointer", 
                    borderRadius: "9px"}} />
            </form>
        </div>
    )
}
export default Login