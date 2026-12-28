import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Addviews(){
    let[title, settitle]=useState("");
    let[author,setauthor]=useState("");
    let[isbn,setisbn]=useState("");
    let[price,setprice]=useState("");

let nav=useNavigate();

    function save(e){
    e.preventDefault();
     let Data={title:title,
        author:author,
        isbn:isbn,
        price:price};
    axios.post("http://localhost:8080/api/Viewbooks",Data)
    .then(res=>{
    alert ("view added  !");
    }).catch(err=>{
    alert(err);
    })  
  }

const gotoView = () =>{
    nav("/");
  };

 return(
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-6 mx-auto py-5 ">
                    <h1>Add new Views</h1>
               <form onSubmit={save}>  

                 <label>title</label>
                 <input className="form-control mb-3" value={title} onChange={(e)=>settitle(e.target.value)}/>

                 <label>author</label>
                 <input className="form-control mb-3" value={author} onChange={(e)=>setauthor(e.target.value)}/>

                <label>isbn</label>
                 <input className="form-control mb-3" value={isbn} onChange={(e)=>setisbn(e.target.value)}/>

                 <label>price</label>
                 <input className="form-control mb-3" value={price} onChange={(e)=>setprice(e.target.value)}/>
            
               
                   
                   <button   className="btn btn-success w-100">save Views</button>

                  <button type="button" className="btn btn-secondary w-100 mt-2"  onClick={gotoView}>backtolist</button>
                     
                     
                 </form>

                </div>
            </div>
        </div>
        </>
    )
}
export default Addviews;