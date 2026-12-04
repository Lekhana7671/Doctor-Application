import {Link, useNavigate} from "react-router-dom"
function Navbar(){
    let nav = useNavigate()
    let container = {
        display: "flex",
        padding: "15px",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "black",
        color: "white",
        marginBottom: "15px"
    }
    return(
        <>
            <div style={container}>
                <h1>Doctor Application</h1>
                <nav>
                    <button><Link to="/">Home</Link></button> &nbsp;
                    <button onClick={()=>{nav("/addDoctor/")}}>Add Doctor</button>
                </nav>
            </div>
        </>
    )
}
export default Navbar;