import { BrowserRouter, Routes,Route } from "react-router-dom"
import Header from "./components/Header"
import List from "./pages/List"
import Map from "./pages/Map"
import Buttons from "./components/Buttons"
import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { getFlights } from "./redux/actions"
import Modal from "./components/Modal"



const App = () => {

  const dispatch=useDispatch();

  const [detailId,setDetailId]=useState(null);

  useEffect(()=>{
    dispatch(getFlights());
  },[]);

  return (
    <BrowserRouter>
     <Header/>
     <Buttons/> 
      <Routes>
        <Route path="/" element={<Map setDetailId={setDetailId}/>}/>
        <Route path="/list" element={<List setDetailId={setDetailId} />}/>
      </Routes>

      {detailId && <Modal id={detailId} close={() => setDetailId(null)}/> }
    </BrowserRouter>
  )
}

export default App
