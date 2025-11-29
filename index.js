
   let data= 
[
  {
    "id": "1",
    "name": "niha"
  },
  {
    "id": "2",
    "name": "isha"
  },
  {
    "id": "3",
    "name": "reena"
  }
]
   

   let options ={
    "method" : "POST",
    "headers" : {
       "Content-Type": "application/json"

    }
}
for(i=0;i<data.length;i++){
    let obj=data[i];

    options.body=JSON.stringify(obj)
    fetch("http://localhost:4000/Student_data",options)
    .then(res => {
        if(res.ok){
            console.log(res.statusText);
            
        }else{
            console.log("data not found");
            
        }
    })
}