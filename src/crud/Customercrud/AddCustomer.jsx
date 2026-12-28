import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Addcustomer(){

    let [name,setname]=useState("");
   let[email,setemail]=useState("");
   let [phone,setphone]=useState("");
   let[product,setproduct]=useState("");

   let nav = useNavigate();

   function save(e){
    e.preventDefault();
    let Data={name:name,email:email,
        phone:phone,product:product
    };
    axios.post("http://localhost:8080/api/customer",Data).then(res=>{
     alert("customer added !");
    
    }).catch(err=>{
        alert(err);
    })
}

const gotoView = () => {
nav("/ ")
}
    return(
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-6 mx-auto py-5">
                    <h1 className="text-center">Add new customer</h1>
                    <form onSubmit={save}>
                     <label>name</label>
                     <input className="form-control mb-3"
                     value={name}
                     onChange={(e)=>setname(e.target.value)}/>

                     <label>email</label>
                     <input className="form-control mb-3"
                     value={email}
                     onChange={(e)=>setemail(e.target.value)} />

                     <label>phone</label>
                     <input className="form-control mb-3"
                     value={phone} onChange={(e)=>setphone(e.target.value)}/>

                     <label>product</label>
                     <input className="form-control mb-3"
                     value={product} onChange={(e)=>setproduct(e.target.value)}/>

                     <button className="btn btn-success w-100">save customer</button>

                     <button type="button" className="btn btn-secondary w-100 mt-2"
                    onClick={gotoView}>Back to list</button>
                    </form>
                    
                </div>
            </div>
        </div>
        </>
 )
}
export default Addcustomer;
