import { useState } from "react";
import { useUsersStore } from "../store/usersStore";
import { Navbar } from "../components/Navbar";


export function RegisterPsge(){
    const createUser = useUsersStore(s => s.createUser)
    const [isLoading, setIsLoading] = useState(false)

    const [username, setUsername] = useState()
    const [password, setPassword] = useState()
    const [email, setEmail] = useState()
    const [user_type, setUserType] = useState()


    async function handleSubmit(e){
        e.preventDefault()
        const data = {username, password, email, user_type}
        setIsLoading(true)
        const created = await createUser(data)
        setIsLoading(false)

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
            <h2>create page</h2>
            <Navbar/>

            <form className="form" onSubmit={handleSubmit}>
                <label>username: <input type="text" defaultValue={username} onChange={(e) => {setUsername(e.target.value)}}/></label>
                <label>password: <input type="text" defaultValue={password} onChange={(e) => {setPassword(e.target.value)}}/></label>
                <label>email: <input type="email" defaultValue={email} onChange={(e) => {setEmail(e.target.value)}}/></label>
                <label>user_type: 
                     <select defaultValue={user_type} onChange={(e)=> {setUserType(e.target.value)}}>
                        <option defaultValue="admin" >admin</option>
                        <option defaultValue="intelegent" >intelegent</option>
                        <option defaultValue="air-force">air-force</option>
                    </select>
                 </label>
                <button type="submit">create</button>
            </form>
        </div>
    )
}



