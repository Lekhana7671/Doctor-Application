import { useNavigate } from "react-router-dom"
import { useContext } from "react";
import { UserContext } from "../context/ContextData";

/* function DoctorCard(props){
    return(
        <div>
            <h3>Name: {props.name}</h3>
            <h3>Salary: {props.salary}</h3>
            <h3>Gender: {props.gender}</h3>
            <h3>Age: {props.age}</h3>
            <h3>Specialization: {props.specialization}</h3>
        </div>
    )
}
export default DoctorCard */
function DoctorCard({ id = "-----", name = "-----", salary = "-----", age = "-----", gender = "-----", specialization = "-----", handleDelete }) {
    let nav = useNavigate();
    // let user = localStorage.getItem("user")
    let {user} = useContext(UserContext)
    return (
        <div style={{ border: "2px solid black", borderRadius: "5px", width: "20%", padding: "15px" }}>
            <h3 style={{ marginBottom: "15px" }}>Name: {name}</h3>
            <h3 style={{ marginBottom: "15px" }}>Salary: {salary}</h3>
            <h3 style={{ marginBottom: "15px" }}>Gender: {gender}</h3>
            <h3 style={{ marginBottom: "15px" }}>Age: {age}</h3>
            <h3 style={{ marginBottom: "15px" }}>Specialization: {specialization}</h3>
            {
                user ? (<><button style={{
                    backgroundColor: "#0F766E",
                    color: "#FFFFFF",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontWeight: "bold", marginRight: "10px"
                }} onClick={() => nav("/updateDoctor/" + id)}>Update Doctor</button>
                    <button style={{
                        backgroundColor: "rgb(255, 0, 0)",
                        color: "#FFFFFF",
                        border: "none",
                        padding: "8px 12px",
                        borderRadius: "6px",
                        cursor: "pointer",
                        fontWeight: "bold"
                    }} onClick={() => { handleDelete(id) }}>Delete Doctor</button></>) : (<></>)
            }

        </div>
    )
}
export default DoctorCard