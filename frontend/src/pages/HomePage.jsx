import { useState } from "react";
import { useLauncherStore } from "../store/LauncherStore";
import { useEffect } from "react";
import { useNavigate } from "react-router";
import { Table } from "../components/Table";
import { Navbar } from "../components/Navbar";

export function HomePage(){
    const navigate = useNavigate()
    const launchers = useLauncherStore(s => s.launchers)
    const getLaunchers = useLauncherStore(s => s.getLaunchers)

    const [isLoading, setIsLoading] = useState(true)

    useEffect(()=> {
        setIsLoading(true)
        async function fetchData(){
           await getLaunchers()
        }
        fetchData()
        setIsLoading(false)
    },[])
    
   


    if (isLoading){
        return(
            <div className="loading">
                <p>
                    loading...
                </p>
            </div>
        )
    }

    return (
        <div className="page">
            <h1>Home Page</h1>
                <Navbar/>

            
            <h2>Launchers List</h2>
            <main>
               <Table data={launchers}/>
            </main>
        </div>
    )
}