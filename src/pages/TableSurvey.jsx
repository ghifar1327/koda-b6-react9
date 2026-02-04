import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteData } from "../redux/reducers/formSurvey";

export default function TableSurvey() {
    const dispatch = useDispatch()
    const data = useSelector(state => state.survey.data)
    console.log(data)
  return (
    <main  className="px-[20%] py-[5%] text-center text-xl">
      <table className="w-full">
        <thead>
          <tr>
            <th  className="p-2 border-2 bg-violet-500">Name</th>
            <th  className="p-2 border-2 bg-violet-500">Age</th>
            <th  className="p-2 border-2 bg-violet-500">Gender</th>
            <th  className="p-2 border-2 bg-violet-500">Smoker?</th>
            <th  className="p-2 border-2 bg-violet-500">Cigarettes</th>
            <th  className="p-2 border-2 bg-violet-500">X</th>
          </tr>
        </thead>
        <tbody>
            {data.map((item)=>{
                return <tr key={item.id}  className={`${item.id %2 !== 0 ? "bg-amber-200" : ""}`}>
                    <td className="p-1 border">{item.name}</td>
                    <td className="p-1 border">{item.age}</td>
                    <td className="p-1 border">{item.gender}</td>
                    <td className="p-1 border">{item.smoker}</td>
                    <td className="p-1 border">{item.cigarette?.length ? item.cigarette.join(", ") : "-"}</td>
                    <td className="p-1 border"> <button onClick={()=> dispatch(deleteData(item.id))} className="text-red-600 font-bold cursor-pointer">Delete</button></td>
                </tr>
            })}
        </tbody>
      </table>
    </main>
  );
}
