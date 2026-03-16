import { useEffect } from "react";
import { useState } from "react"

export function Table({data}){
    // // const [dataT, setDataT] = useState(data)
    // // // console.log(data);
    // useEffect(()=>{
    //     setDataT(data)
    // },[])
    if (!data) return <p>no launchers has been inserted yet</p>
    
    // if (typeof data === "object"){
    //     let dataArr = []
    //     dataArr.push(dataT)
    //     setDataT(dataArr)
    // }
    
    const columns = Object.keys(data[0])
    return (
        <table>
            <thead>
                <tr className="tr">
                    {columns.map(col => {
                       return <th className="th" key={col}>{col}</th>
                    })}
                </tr>
            </thead>
            <tbody>
                {data.map((row, i) => {
                   return <tr className="tr" key={i}>
                        {columns.map(col => {
                           return <td className="td"  key={col}>{row[col]}</td>
                        })}
                    </tr>
                })}
            </tbody>
        </table>
    )
}