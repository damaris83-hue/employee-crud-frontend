import { useState } from "react";
import axios from "axios";

function UpdateConsumer({ consumer, onBack, onUpdated }) {
    let [name, setName] = useState(consumer.name);
    let [email, setEmail] = useState(consumer.email);
    let [phone, setPhone] = useState(consumer.phone);
    

    function update(e) {
        e.preventDefault();
        let data = { name: name, email: email, phone: phone };
        axios.put("http://localhost:8080/api/consumer/" + consumer.id, data).then(res => {
            alert("Consumer Updated Sir!");
            onUpdated();
        }).catch(err => {
            alert(err);
        });
    }
     

    return (
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-6 mx-auto py-5">
                    <h1 className="text-center">Update Consumer - {consumer.id}</h1>
                    <form onSubmit={update}>
                        <label>Name</label>
                        <input className="form-control mb-3" value={name} onChange={(e)=>setName(e.target.value)} required />

                        <label>Email</label>
                        <input className="form-control mb-3" value={email} onChange={(e)=>setEmail(e.target.value)} required />

                        <label>Phone</label>
                        <input className="form-control mb-3" value={phone} onChange={(e)=>setPhone(e.target.value)} required />

                        <button className="btn btn-warning w-100">Update Consumer</button>
                        <button type="button" className="btn btn-secondary w-100 mt-2" onClick={onBack}>Back To List</button>
                    </form>
                </div>
            </div>
        </div>
        </>
    )
}

export default UpdateConsumer;