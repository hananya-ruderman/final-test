import { useState } from "react";
import { useLauncherStore } from "../store/LauncherStore";
import { useEffect } from "react";

export function HomePage(){
    const launchers = useLauncherStore(s => s.launchers)
    const getLaunchers = useLauncherStore(s => s.getLaunchers)

    const [isLoading, setIsLoading] = useState(false)

    useEffect(async ()=> {
        setIsLoading(true)
        await getLaunchers()
        setIsLoading(false)
    },[])

    return (
        <div className="page">
            <h1>Home Page</h1>
            <h2>Launchers List</h2>
            <main>
                {launchers}
            </main>
        </div>
    )
}