 import React, {useState} from 'react'
 import bg from "./assets/img6.avif";
 function ExpenseTracker () {
     
    const [list,setList] = useState([]);
    const [title, setTitle] = useState("");
    const [amount,setAmount] = useState();
    const[category,setCategory] = useState("");
    const[editId, setEditId] = useState(null);
             
    const handleEdit = (item) => {
        setTitle (item.title);
        setAmount(item.amount);
        setCategory(item.category);
        setEditId(item.id);
    };
    
    const handleAdd = () => {

        if(editId !== null){
            setList(
                list.map(item=>item.id === editId ? {...item,title, amount, category} : item)
            );
            setEditId (null);
            alert ("Item is updated");
        }else{
            const newList = {
            id : Date.now(),
             
            title : title,
            amount : Number(amount),
            category : category,
        }
        setList([...list,newList]);



        }
         
        // to clear inputs

        setTitle("");
        setAmount("");
        setCategory("");
    }
    const handleRemove = (id) => {
        setList (list => list.filter((item=>item.id!==id)))
        alert("Item is deleted");

    }
     const handleAmount = (event) => {
        setAmount(event.target.value)

    }
    const handleTitle = (event) => {
        setTitle(event.target.value)

    }
    
    const handleCategory = (event) => {
        setCategory(event.target.value)

    }
    const handleTotal =list.reduce((sum,item) => sum + Number(item.amount),0);
    
    


    return(
        <>
        <h2 className = "heading">Expense Tracker</h2>
          
         
        
        <div className = "input">
           <input className = "title" type="text" placeholder = "Enter Title" value = {title} onChange = {handleTitle}/>
           <input className = "category" type="text" placeholder = "Enter Category" value = {category} onChange = {handleCategory}/>
           <input className = "amount" type="number" placeholder = "Enter amount" value = {amount} onChange = {handleAmount}/>
           <button className= "add" onClick = {handleAdd}>Add</button>
        </div>
        <ul className = "expense-list"> 
            {list.map((item)=><li key={item.id}  >  {item.title}  {item.category}  {item.amount}
                <button className = "delete" onClick ={()=>handleRemove(item.id)}>Delete</button>
                <button className = "edit" onClick = {()=> handleEdit(item)}>Edit</button>
            </li>)}
        </ul>

        <h2 className = "heading1">Expenses Dashboard</h2>
        <div className = "dashboard">
           <h3 className = "total-expense">Total Expenses : ₹{handleTotal}</h3>
           <h3 className = "transaction-count">Transactions  : {list.length}</h3>
        </div>
        

        
           
        
        
        
        </>
         

    );
 }
 export default ExpenseTracker;