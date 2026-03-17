import { useState } from "react";
import { useUsersStore } from "../store/usersStore";
import { useNavigate } from "react-router";
import { Navbar } from "../components/Navbar";


export function LoginPage(){
    const userLogin = useUsersStore(s => s.userLogin)
    const getCurrentUser = useUsersStore(s=> s.getCurrentUser)
    const [isLoading, setIsLoading] = useState(false)

    const [username, setUsername] = useState()
    const [password, setPassword] = useState()
    const navigate = useNavigate()
    

    async function handleSubmit(e){
        e.preventDefault()
        const data = {username, password}
        setIsLoading(true)
        const login = await userLogin(data)
        setIsLoading(false)
        getCurrentUser()
        navigate('/homePage')
        

    }

    if (isLoading){
        return(
            <div>
                <p>
                    creating...
                </p>
            </div>
        )
    }
    return(
         <div className="page">
            <h2>login page</h2>
                <Navbar/>

            <form className="form" onSubmit={handleSubmit}>
                <label>username: <input type="text" defaultValue={username} onChange={(e) => {setUsername(e.target.value)}}/></label>
                <label>password: <input type="text" defaultValue={password} onChange={(e) => {setPassword(e.target.value)}}/></label>
                
                <button type="submit">login</button>
            </form>
        </div>
    )
}





