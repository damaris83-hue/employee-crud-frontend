import { useEffect, useState } from "react";
import axios from "axios";

import AddConsumer from "./crud/AddConsumer";
import UpdateConsumer from "./crud/Updateconsumer";

function VisionConsumer(){
    let [consumer, setConsumer] = useState([]);
    let [show,setShow]=useState("list");
    let [selected,setSelected]=useState(null);

    function loadData(){
        axios.get("http://localhost:8080/api/consumer").then(res=>{
            setConsumer(res.data);
        }).catch(err=>{
            alert(err);
        })
    }

    useEffect(()=>{
        loadData();
    },[])

      //if add button clicked,show add page
if(show === "add"){
        return < AddConsumer onBack={()=>setShow("list")} onAdded={()=>("list")}/>
    }

//if update button clicked, show update page
    if(show === "update"){
        return<UpdateConsumer consumer={selected} onBack ={()=>setShow("list")} onUpdated={()=>setShow("list")}/>
     }

     

    return(


        <>
        <div className="container">
            <div className="row">
                <div className="col-md-12 py-5 text-center">
                    <h2>Consumer List</h2>

<button className="btn btn-primary mb-3" onClick={()=>setShow("add")}>+ Add New Consumer</button>

                    <table className="table table-bordered">
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Phone</th>

                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {consumer.map((e)=>(
                                <tr key={e.id}>
                                    <td>{e.id}</td>
                                    <td>{e.name}</td>
                                    <td>{e.email}</td>
                                    <td>{e.phone}</td>
                                    <td>
                                        <button className="btn btn-warning btn-sm" onClick={()=>{ setSelected(e); setShow("update");}}>Update</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </>
    )
}

export default VisionConsumer;