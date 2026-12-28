import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";


function Updatecustomer(){
    const [name,setname]=useState("");
    const[email,setemail]=useState("");
    const[phone,setphone]=useState("");
    const[product,setproduct]=useState("");
     
    const nav = useNavigate();

    const {id} = useParams();

    useEffect(() => {
        axios.get(`http://localhost:8080/api/customer/${id}`).then((res) => {
            setname(res.data.name);
            setemail(res.data.email);
            setphone(res.data.phone);
            setproduct(res.data.product);

        }).catch((err) => {
            alert(err);
        })
    },[])

const gotoView = () => {
        nav("/")
    }

    const Updatecustomer = () => {
        axios.put(`http://localhost:8080/api/customer/${id}`, {name, email, phone, product}).then(() => {
            nav("/");
        }).catch((err) => {
            alert(err);
        } )
    }
    return(
        <>
        <div className="container">
            <div className="row">
                <div class="col-md-6 mx-auto py-5">
                    <h1 className="text-center">Update customer</h1>
                    <form>

                  <label>name</label>
                        <input className="form-control mb-3" 
                         onChange={(e)=>setname(e.target.value)}
                         defaultValue={name}
                         />

                        <label>email</label>
                        <input className="form-control mb-3" defaultValue={email} onChange={(e)=>setemail(e.target.value)}/>

                        <label>phone</label>
                        <input className="form-control mb-3" defaultValue={phone} onChange={(e)=>setphone(e.target.value)}/>

                        <label>product</label>
                        <input className="form-control mb-3 " defaultValue={product} onChange={(e)=>setproduct(e.target.value)}/>

                        <button className="btn btn-warning w-100" onClick={Updatecustomer}>Update customer</button>
                        <button type="button" className="btn btn-secondary w-100 mt-2"onClick={gotoView}>Back to list</button>
                        </form>
                </div>
            </div>
        </div>
        </>
    );

}
export default Updatecustomer;