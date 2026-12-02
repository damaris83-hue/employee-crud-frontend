import { useState } from "react";
import axios from "axios";

function AddConsumer({ onBack, onAdded }) {
    let [name, setName] = useState("");
    let [email, setEmail] = useState("");
    let [phone, setPhone] = useState("");
    
    
    function save(e) {
        e.preventDefault();
        let data = { name: name, email: email, phone: phone };
        axios.post("http://localhost:8080/api/consumer", data).then(res => {
            alert("Consumer Added Sir!");
            onAdded();
        }).catch(err => {
            alert(err);
        });
    }
    

    return (
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-6 mx-auto py-5">
                    <h1 className="text-center">Add New Consumer</h1>
                    <form onSubmit={save}>
                        <label>Name</label>
                        <input className="form-control mb-3" value={name} onChange={(e)=>setName(e.target.value)} required />

                        <label>Email</label>
                        <input className="form-control mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required />

                        <label>Phone</label>
                        <input className="form-control mb-3" value={phone} onChange={(e)=>setPhone(e.target.value)} required />

                        <button className="btn btn-success w-100">Save Consumer</button>
                        <button type="button" className="btn btn-secondary w-100 mt-2" onClick={onBack}>Back To List</button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}

export default AddConsumer;