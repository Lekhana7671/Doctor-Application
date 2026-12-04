import { useParams } from "react-router-dom"

function UpdateDoctor(){
    let {id} = useParams()
    return(
        <>
           <h1>Welcome to Update Doctor Component</h1>
           <h3>ID : {id}</h3>
        </>
    )
}
export default UpdateDoctor