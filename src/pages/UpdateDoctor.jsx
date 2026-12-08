import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"

function UpdateDoctor() {
    let { id } = useParams()
    let [name, setName] = useState("");
    let [salary, setSalary] = useState("");
    let [age, setAge] = useState("");
    let [gender, setGender] = useState("");
    let [specialization, setSpecialization] = useState("");
    let nav = useNavigate()
    let handleData = async (e) => {
            e.preventDefault();
            try {
                let updateDoctor = { name, gender, age, salary, specialization }
                let resp = await axios.put(`https://api-bdti.onrender.com/doctors/${id}`, updateDoctor)
                console.log(resp)
                alert("Doctor details updated successfully!!")
                nav("/")
            }
            catch (error) {
                console.error(error)
            }
    }
    useEffect(() => {
        async function getDetails() {
            let res = await axios.get(`https://api-bdti.onrender.com/doctors/${id}`)
            let doctorData = res.data;
            setName(doctorData.name ?? "")
            setGender(doctorData.gender ?? "")
            setAge(doctorData.age ?? "")
            setSalary(doctorData.salary ?? "")
            setSpecialization(doctorData.specialization ?? "")
        }
        getDetails();
    }, [])
    return (
        <div className="container">
            <form onSubmit={handleData}>
                <h1 style={{marginBottom: "15px",textAlign:"center"}}>Update Doctor Details</h1>
                <input type="text" name="name" value={name} placeholder="Enter your Name" onChange={(e) => { setName(e.target.value) }} /> <br /><br />
                <input type="text" name="salary" value={salary} placeholder="Enter your Salary" onChange={(e) => { setSalary(e.target.value) }} /> <br /><br />
                <input type="text" name="age" value={age} placeholder="Enter your Age" onChange={(e) => { setAge(e.target.value) }} /> <br /><br />
                <input type="text" name="gender" value={gender} placeholder="Enter your Gender" onChange={(e) => { setGender(e.target.value) }} /> <br /><br />
                <input type="text" name="specialization" value={specialization} placeholder="Enter your Specialization" onChange={(e) => { setSpecialization(e.target.value) }} /> <br /><br />
                <input type="submit" 
                style={{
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
export default UpdateDoctor