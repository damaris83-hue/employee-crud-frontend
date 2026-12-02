import { useEffect,useState } from "react";
import axios from "axios";

import AddCustomer from "./Addcustomer"
import UpdateCustomer from "./UpdateCustomer";

function CustomerView(){
    let[customer, setcustomer]=useState([]);
    let[show,setShow]=useState("list");
    let[selected,setSelected]=useState(null);
    
    useEffect (()=>{
       axios.get('http://localhost:8080/api/customer').then(res=>{
        setcustomer(res.data);
       }).catch(err=>{
           alert(err);
       })
},[]);


//if add button clicked show addpage
if (show === "add"){
    return<AddCustomer onBack={()=>setShow("list")} onAdded={()=>("list")}/>
}
//if update button clicked show updatepage
if(show ==="update"){
    return <updateCustomer Customer={selected} onBack={()=>setShow("list")} onupdated={()=>setShow("list")}/>

    
}


return(
    <>
    <div className="container">
        <div className="row">
            <div className ="col-md-12 py-5 text-center">
            <h2>Customer List</h2>

             <button className="btn btn-primary mb-3" onClick={()=>setShow("list")}>+Addcustomer</button>

    
            <table className="table table-bordered">
            <thead>
                <tr>
                    <th> id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>phone</th>
                    <th>product</th>

                </tr>
            </thead>
            <tbody>
                {
           customer.map((customer)=>
                (
                    <tr key={customer.id}>
                        <td>{customer.id}</td>
                        <td>{customer.name}</td>
                        <td>{customer.email}</td>
                        <td>{customer.phone}</td>
                        <td>{customer.product}</td>
                        <td>
                            <button className="btn-btn-warning btn-sm" onClick={()=>{setSelected(customer);setShow("update");}}>update</button>
                            
                        </td>
                        <button onClick={()=>setShow("list")}>Back</button>
                    </tr>
                 ) )
            }
        
                    </tbody>
                    </table>
                    </div>
        </div>
    </div>
    </>
)
   
}
export default CustomerView;