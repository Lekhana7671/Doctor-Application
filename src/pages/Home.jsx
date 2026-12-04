import { useEffect, useState } from "react";
import DoctorCard from "../component/DoctorCard";

function Home() {
    let [doctorData, setDoctorData] = useState([]);
    let [searchDoctor, setSerachDoctor] = useState("")
    useEffect(() => {
        fetch("https://api-bdti.onrender.com/doctors")
            .then((resp) => (resp.json()))
            .then((data) => { setDoctorData(data) })
            .catch((error) => (console.log(error)))
    }, [])
    let filterDoctor = doctorData.filter((d) => {
        return d.name.toLowerCase().includes(searchDoctor.toLowerCase())
    })

    let container = {
        display: "flex",
        justifyContent: "flex-start",
        flexWrap: "wrap",
        gap: "20px",
        margin: "22px",
    }

    return (
        <div>
            <center>
                <label style={{ fontSize: "25px" }}>Search for Doctor </label>
                <input type="text" name="search" id="search" onChange={(e) => {
                    setSerachDoctor(e.target.value)
                }} style={{
                    padding: "10px", width:
                        "30%", borderRadius: "8px", border: "2px solid black"
                }} />
            </center>
            <div style={container}>
                {filterDoctor.length > 0 ? (filterDoctor.map((d) => (
                    <DoctorCard  key={d.id} id={d.id} name={d.name} age={d.age} salary={d.salary}
                        gender={d.gender} specialization={d.specialization} />
                ))) : <h1>No Doctor Found ...</h1>}
            </div>
        </div>

    )
}

export default Home;