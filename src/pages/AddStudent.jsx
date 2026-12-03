
import { useState } from "react";

function AddStudent() {
    let [name, setName] = useState("");
    let [rollno, setRollno] = useState("");
    let [course, setCourse] = useState("");
    let [gender, setGender] = useState("");
    let [specialization, setSpecialization] = useState("");

    let handleData = (e) => {
        e.preventDefault();

        console.log("Name :" + name);
        console.log("Roll No :" + rollno);
        console.log("Course :" + course);
        console.log("Gender :" + gender);
        console.log("Specialization :" + specialization);

        setName("");
        setRollno("");
        setCourse("");
        setGender("");
        setSpecialization("");
    };

    return (
        <>
            <form onSubmit={handleData}>
                <h1>Add Student</h1>

                <input
                    type="text"
                    name="name"
                    value={name}
                    placeholder="Enter your Name"
                    onChange={(e) => { setName(e.target.value) }}
                />
                <br /><br />

                <input
                    type="text"
                    name="rollno"
                    value={rollno}
                    placeholder="Enter your Roll Number"
                    onChange={(e) => { setRollno(e.target.value) }}
                />
                <br /><br />

                <input
                    type="text"
                    name="course"
                    value={course}
                    placeholder="Enter your Course"
                    onChange={(e) => { setCourse(e.target.value) }}
                />
                <br /><br />

                <input
                    type="text"
                    name="gender"
                    value={gender}
                    placeholder="Enter your Gender"
                    onChange={(e) => { setGender(e.target.value) }}
                />
                <br /><br />

                <input
                    type="text"
                    name="specialization"
                    value={specialization}
                    placeholder="Enter your Specialization"
                    onChange={(e) => { setSpecialization(e.target.value) }}
                />
                <br /><br />

                <input type="submit" />
            </form>
        </>
    );
}

export default AddStudent;
