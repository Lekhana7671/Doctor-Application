import { Link, useNavigate } from "react-router-dom"
function Navbar1() {
    let nav = useNavigate()
    let container = {
        display: "flex",
        padding: "15px",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "#0F766E",
        color: "white",
        marginBottom: "15px"
    }
    return (
        <>
            <div style={container}>
                <h1>Doctor Application</h1>
                <nav>
                    {/* <button><Link to="/">Home</Link></button> &nbsp; */}
                    <button style={{
                        padding: "6px 14px",
                        borderRadius: "9px",
                        backgroundColor: "white",
                        color: "#0F766E",
                        border: "none",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }} onClick={() => { nav("/") }}>Home</button> &nbsp;
                    <button style={{
                        padding: "6px 14px",
                        borderRadius: "9px",
                        backgroundColor: "white",
                        color: "#0F766E",
                        border: "none",
                        fontWeight: "bold",
                        cursor: "pointer"
                    }} onClick={() => { nav("/addDoctor/") }}>Add Doctor</button>
                </nav>
            </div>
        </>
    )
}
export default Navbar1;