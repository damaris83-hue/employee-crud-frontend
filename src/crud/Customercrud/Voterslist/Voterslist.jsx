import { useState,useEffect } from "react";
import axios from "axios";
import upadtevoter from "./updatevoter"
import { useNavigate } from "react-router-dom";

function Voterslist(){
  let  [voter, setvoter]=useState([]);
   let [show, setshow]=useState("list");
   let[selected,setselected]=useState(null);
   const Navigate= useNavigate();

   useEffect(()=>{
    axios.get("http//localhost:8080/api/voters").then((res)=>{
  setvoter(res.data)
    }).catch(err=>{
        alert(err);
    })
   },[]);

   return(
    <>
    <div className="conatiner">
        <div className="row">
            <div className="co-md-12 py-5 text-center">
                <h2>Voters list</h2>
                <button onClick={()=>Navigate("/add-voter")} className="btn btn-primary my-2">Add voter</button>
                <table className="table table-bordered">
                    <thead>
                        
                            <tr>
                                <th>id</th>
                                <th>name</th>
                                <th>age</th>
                                <th>village</th>
                                <th>nominee</th>
                            </tr>
                        <tbody>
                            {
                                voter.map((map)=>
                                    (
                             <tr key={voter.id}>
                                <td>{voter.id}</td>
                                <td>{voter.name}</td>
                                <td>{voter.age}</td>
                                <td>{voter.village}</td>
                                <td>{voter.nominee}</td>

                                <td>
                                    <a href="#" onClick={()=>update voter(voter.id)} className="btn btn"
                                </td>
                                )

                                
                            }
                        <tbody/>
                        </thead> 
                </table>
            </div>
        </div>
    </div>
    </>
   )

}