import { useEffect,useState } from "react";
import axios from "axios";
import Updatecustomer from "./UpdateCustomer";
import { useNavigate } from "react-router-dom";


function CustomerView(){
    let[customer, setcustomer]=useState([]);
    let[show,setShow]=useState("list");
    let[selected,setSelected]=useState(null);
    const navigate=useNavigate();
    useEffect (()=>{
       axios.get('http://localhost:8080/api/customer').then(res=>{
        setcustomer(res.data)
       }).catch(err=>{
           alert(err);
       })
},[]);

const  deleteCustomer = (id) => {

   if(window.confirm("Are you sure to delete ?")) {
     axios.delete(`http://localhost:8080/api/customer/${id}`).then(() => {
        alert("Deleted Successfully");
        window.location.reload();
    }).catch((err) => {
        alert(err);
    })
   }

}


const updateCustomer = (id) => {

    navigate("/update-customer/"+id);

}

return(
    <>
    <div className="container">
        <div className="row">
            <div className ="col-md-12 py-5 text-center">
            <h2>Customer List</h2>
             <button onClick={()=>navigate("/add-customer")} className="btn btn-primary my-2">+ Add customer</button>
            <table className="table table-bordered">
            <thead>
                <tr>
                    <th> id</th>
                    <th>name</th>
                    <th>email</th>
                    <th>phone</th>
                    <th>product</th>
                    <th>Actions</th>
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
                            <a href="#" onClick={() => updateCustomer(customer.id)} className="btn btn-warning me-2">Update</a>
                        <a href="#" onClick={()=> deleteCustomer(customer.id)} className="btn btn-danger">Delete</a>
                        </td>
                       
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