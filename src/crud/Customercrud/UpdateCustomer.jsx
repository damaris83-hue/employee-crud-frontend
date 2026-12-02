import { useState } from "react";
import axios from "axios";


function UpdateCustomer({Customer ,onBack,onUpdated}){
    let [name,setname]=useState(Customer.name);
    let [email,setemail]=useState(Customer.email);
    let [phone,setphone]=useState(Customer.phone);
    let[product,setproduct]=useState(Customer.product);

    function UpdateCustomer({customer}){
        e.preventDefault();
        let data={name:name,email:email,phone:phone,product:product};
        axios.put("http://localhost:8080/api/customer/"+ Customer.id,data).then(res=>{
            alert("Customer updated");
            onUpdated();
        }).catch(err=>{
            alert(err);
        });
    }
    return(
        <>
        <div className="container">
            <div className="row">
                <div class="col-md-6 mx-auto py-5">
                    <h1 className="text-center">UpdateCustomer- {Customer.id}</h1>
                    <form onsubmit={update}>
                        <label>name</label>
                        <input className="form-control mb-3" value={name} onchange={(e) => setname(e.target.value)}required/>

                        <label>email</label>
                        <input className="form-control mb-3" value={email} onChange={(e)=>setemail(e.target.value)}required/>

                        <label>phone</label>
                        <input className="form-control mb-3" value={phone} onChange={(e)=>setphone(e.target.value)}required/>

                        <label>product</label>
                        <input className="form-control mb-3 " value={product} onChange={(e)=>setproduct(e.target.value)}required/>

                        <button className="btn btn-warning w-100">Updatecustomer</button>
                        <button type="button" className="btn btn-secondary w-100 mt-2"onClick={onBack}>Back to list</button>
                        </form>
                </div>
            </div>
        </div>
        </>
    )

}
export default UpdateCustomer;