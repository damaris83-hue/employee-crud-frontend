import { useState,useEffect } from "react";
import axios from "axios";
import {  useNavigate,useParams} from "react-router-dom";

function updateviews(){
    const[title,settitle]=useState("");
    const[author,setauthor]=useState("");
    const[isbn,setisbn]=useState("")
    const[price,setprice]=useState("")

    const nav=useNavigate();
     
    const {id}=useParams();

    useEffect(()=>{
        console.log("ID:"+id);
        axios.get(`http://localhost:8080/api/Viewbooks/${id}`).then((res)=>{
          settitle(res.data.title) ;
          setauthor(res.data.author) ;
           setisbn(res.data.isbn); 
           setprice(res.data.price); 
            }).catch((err)=>{
        alert(err);
    })
},[])

const gotoView=()=>{
    nav("/")
}

const updateviews = () =>{
    axios.put(`http://localhost:8080/api/Viewbooks/${id}`,{title,author,isbn,price}).then(()=>{
        nav("/");
    }).catch((err)=>{
        alert(err);
    })
}
    return(
        <>
        <div className="container">
            <div className="row">
                <div className="col-md-6 mx-auto py-5">
                    <h2 className="text-center">update views</h2>
                    <form >
                     <label>title</label>
                    <input className="form-control mb-3"
                    onChange={(e)=>settitle(e.target.value)} defaultValue={title} />

                     <label>author</label>
                    <input className="form-control mb-3" defaultValue={author}
                    onChange={(e)=>setauthor(e.target.value)}/>

                     <label>isbn</label>
                    <input className="form-control mb-3" defaultValue={isbn}
                    onChange={(e)=>setisbn(e.target.value)}/>


                   <label>price</label>
                    <input className="form-control mb-3"  defaultValue={price}
                    onChange={(e)=>setprice(e.target.value)}/>

               
                    <button type="button"  className="btn btn-warning w-100" onClick={updateviews}>updateviews</button>

                <button type="button" className="btn btn-secondary w-100 mt-2" onClick={gotoView}>Back to list</button>
</form>

                </div>
            </div>
        </div>
        </>
    )
}
export default updateviews;