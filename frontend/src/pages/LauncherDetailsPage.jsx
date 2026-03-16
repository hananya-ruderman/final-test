import { useNavigate } from "react-router"

export function LauncherDetailsPage({data}){
    const navigate = useNavigate()
    function handleBack(){
        navigate('/')
    }

    return(
        <div>
            {data}
            <button onClick={handleBack}>back to home page</button>
        </div>
        
    )
}