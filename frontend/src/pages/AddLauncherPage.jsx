import { useState } from "react";
import { useLauncherStore } from "../store/LauncherStore";

export function AddLaunncherPage(){
    const createLauncher = useLauncherStore(s => s.createLauncher)
    const [isLoading, setIsLoading] = useState(false)
    const [city, setCity] = useState()
    const [rocketType, setRocketType] = useState()
    const [latitude, setLatitude] = useState()
    const [longitude, setLongitude] = useState()
    const [name, setName] = useState()


    async function handleSubmit(e){
        e.preventDefault()
        const data = {city, rocketType, latitude, longitude, name}
        // formData.append("city", "city")
        // formData.append("rocketType", rocketType)
        // formData.append("latitude", latitude)
        // formData.append("longitude", longitude)
        // formData.append("name", name)
        // console.log(formData);
        setIsLoading(true)
        const created = await createLauncher(data)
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
            <form className="form" onSubmit={handleSubmit}>
                <label>city: <input type="text" defaultValue={city} onChange={(e) => {setCity(e.target.value)}}/></label>
                <label>rocketType: 
                     <select defaultValue={rocketType} onChange={(e)=> {
                        setRocketType(e.target.value)}}>
                        <option defaultValue="Shahab3" >Shahab3</option>
                        <option defaultValue="Fetah110" >Fetah110</option>
                        <option defaultValue="Radwan">Radwan</option>
                        <option defaultValue="Kheibar">Kheibar</option>
                    </select>
                 </label>
                <label>latitude: <input type="number" defaultValue={latitude} onChange={(e) => {setLatitude(e.target.value)}}/></label>
                <label>longitude: <input type="number" defaultValue={longitude} onChange={(e) => {setLongitude(e.target.value)}}/></label>
                <label>name: <input type="text" defaultValue={name} onChange={(e) => {setName(e.target.value)}}/></label>
                <button type="submit">create</button>
            </form>
        </div>
    )
}


// city  
// ● rocketType 
// ● latitude - number  
// ● longitude - number  
// ● name