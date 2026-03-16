import { useState } from "react";
import { useLauncherStore } from "../store/LauncherStore";
import { useEffect } from "react";
import { useNavigate } from "react-router";

export function HomePage(){
    const navigate = useNavigate()
    const launchers = useLauncherStore(s => s.launchers)
    const getLaunchers = useLauncherStore(s => s.getLaunchers)

    const [isLoading, setIsLoading] = useState(false)

    useEffect(()=> {
        setIsLoading(true)
        async function fetchData(){
           const data =  await getLaunchers()
           return data
        }
        fetchData()
        setIsLoading(false)
    },[])

    function handleAdd(){
        navigate('/addLauncher')
    }

    return (
        <div className="page">
            <h1>Home Page</h1>
            <nav>
                <button onClick={handleAdd}>add launcher</button>
            </nav>
            <h2>Launchers List</h2>
            <main>
                
            </main>
        </div>
    )
}