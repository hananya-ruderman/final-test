import { useEffect } from "react";
import { useState } from "react"

export function Table({data}){
   
    if (!data) return <p>no launchers has been inserted yet</p>
   
    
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