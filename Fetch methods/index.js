//code for get method

fetch("http://localhost:3000/students")
.then(res=>res.json())
.then((data)=>console.log(data))

//code for put method

let options={
    "method":"PUT",
    "headers":{
        "Content-Type":"application/json"
    },
    "body":JSON.stringify({
        "id":1,
        "name":"shashi"
    })
}
fetch("http://localhost:3000/students/1",options)
.then(res=>{
    if(res.ok){
        console.log("created");
        
    }
    else{
        console.log("not created");
        
    }
})

//code for patch method


let options1={
   "method":"PATCH",
   "headers":{
    "Content-Type":"application/json"
   },
   "body":JSON.stringify({
    "id":1,
    "name":"shashikala"
   })
}
fetch("http://localhost:3000/students/1",options1)
.then(res=>{
    if(res.ok){
        console.log("created");
        
    }else{
        console.log("not created");
        
    }
})

//code for delete method

let options2={
    "method":"DELETE"
}
fetch("http://localhost:3000/students/1",options2)
.then(res=>{
   if(res.ok){
    console.log("deleted");
    
   }else{
    console.log("not deleted");
   }
})


//code for post method

let optipns3={
    "method":"POST",
    "headers":{
        "Content-Type":"application/json"
    },
    "body":JSON.stringify({
        "id":1,
        "name":"sahashi"
    },
    {
        "id":3,
        "name":"shan"
    },
    {
        "id":4,
        "name":"lovvie"
    })
}
fetch("http://localhost:3000/students",optipns3)
.then(res=>{
    if(res.ok){
        console.log("created");
    }else{
        console.log("not created");
    }
})


//code for delete all

 let options4={
    "method":"DELETE"
}
fetch("http://localhost:3000/students")
.then(response=>response.json())
.then(data=>{
    for(let i=0;i<students.length;i++){
        fetch(`http://localhost:3000/students/${students[i].id}`,options4)
        .then(res=>{
            if(res.ok){
        console.log(res.statusText);
        
    }else{
        console.log("not created");
        
    }
        })
    }
})