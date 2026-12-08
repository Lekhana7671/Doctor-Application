import DoctorCard from "./component/DoctorCard"
import AddDoctor from "./pages/AddDoctor"
import AddStudent from "./pages/AddStudent"
import UseState from "./pages/UseState"
import UseEffect from "./pages/UseEffect"
import Home from "./pages/Home";
import Products from "./pages/Products";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from "./component/Navbar"
import UpdateDoctor from "./pages/UpdateDoctor"
import AddDoctor1 from "./pages/AddDoctor"
import PageNotFound from "./pages/PageNotFound"
import './App.css'
import Login from "./pages/Login"
import ProtectedRoute from "./component/ProtectedRoute"
function App() {
  return (
    <div>
      {/* <DoctorCard name="Lekhana" age={21} salary={100000} gender="Female" specialization="AI" /> 
      <DoctorCard name="Sravallika" age={22} /> */}
      {/* <AddDoctor /> */}
      {/* <AddStudent/> */}
      {/* <UseState /> */}
      {/* <UseEffect /> */}
      {/* <Home /> */}
      {/* <Products /> */}
      <BrowserRouter>
      <Navbar />
          <Routes>
            <Route path="/" element={<Home/>} />               
            <Route path="/addDoctor" element={<ProtectedRoute><AddDoctor/></ProtectedRoute>} />
            <Route path="/updateDoctor/:id" element={<UpdateDoctor/>} /> 
            <Route path="*" element={<PageNotFound/>} />
            <Route path="/login" element={<Login />} />
          </Routes>
      </BrowserRouter>
    </div>  
  )
}

export default App;
/* import React from "react";
export default App
class App extends React.Component{
  render(){
    return (
      <h1>Welcome to class component</h1>
    )
  }
}
export default App */