import { useState } from "react";
import axios from 'axios'
import { useNavigate } from "react-router-dom";
function AddDoctor1() {
    let [name, setName] = useState("");
    let [salary, setSalary] = useState("");
    let [age, setAge] = useState("");
    let [gender, setGender] = useState("");
    let [specialization, setSpecialization] = useState("");
    let nav = useNavigate()
    let handleData = async (e) => {
        e.preventDefault()
        console.log("Name :" + name)
        console.log("Salary :" + salary)
        console.log("Age :" + age)
        console.log("Gender :" + gender)
        console.log("Specialization :" + specialization)
        let doctorDetails = { name, salary, age, gender, specialization }
        try {
            let resp = await axios.post('https://api-bdti.onrender.com/doctors/', doctorDetails)
            alert('Doctor Details added successfully ...')
            nav('/')
        } catch (error) {
            console.log(error)
        }

        setName("")
        setGender("")
        setSalary("")
        setSpecialization("")
        setAge("")
    }
    return (
        <div className="container">
            <form onSubmit={handleData}>
                <h1 style={{ marginBottom: "15px", textAlign: "center" }}>Add Doctor Details</h1>
                <input type="text" name="name" value={name} placeholder="Enter your Name" onChange={(e) => { setName(e.target.value) }} /> <br /><br />
                <input type="text" name="salary" value={salary} placeholder="Enter your Salary" onChange={(e) => { setSalary(e.target.value) }} /> <br /><br />
                <input type="text" name="age" value={age} placeholder="Enter your Age" onChange={(e) => { setAge(e.target.value) }} /> <br /><br />
                <input type="text" name="gender" value={gender} placeholder="Enter your Gender" onChange={(e) => { setGender(e.target.value) }} /> <br /><br />
                <input type="text" name="specialization" value={specialization} placeholder="Enter your Specialization" onChange={(e) => { setSpecialization(e.target.value) }} /> <br /><br />
                <input type="submit" style={{
                    width: "100%", 
                    backgroundColor: "#0F766E",
                    color: "white", 
                    border: "none", 
                    fontWeight: "bold", 
                    cursor: "pointer", 
                    borderRadius: "9px"
                }} />
            </form>
        </div>
    )
}

export default AddDoctor1;