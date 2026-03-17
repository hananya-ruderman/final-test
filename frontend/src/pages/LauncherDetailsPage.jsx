import { useNavigate } from "react-router"
import { Table } from "../components/Table"
import { useState } from "react"
import { useLauncherStore } from "../store/LauncherStore"
import { Navbar } from "../components/Navbar";


export function LauncherDetailsPage(){
    const launchers = useLauncherStore(s => s.launchers)
    
    const [data, setData] = useState(launchers)
    
    
    // function handleCity(e){
    //     const {value} = e.target
    //     const launcherFiltered = data.map(laun => {
    //         if (laun.city.toLowerCase().includes(value)) return laun
    // })
    //     setData(launcherFiltered[0])
    //     console.log(launcherFiltered[0]);
        
    // }
    // function handleType(e){

    // }
    
    const navigate = useNavigate()
    function handleBack(){
        navigate('/homePage')
    }

    return(
        <div className="page">
            <Navbar/>

            <input type="text" placeholder="city" />
            <input type="text" placeholder="launcher type" />
            <Table data={data}/>
            <button onClick={handleBack}>back to home page</button>
            
        </div>
        
    )
}