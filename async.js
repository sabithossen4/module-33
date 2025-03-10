const handleUser = () =>{
  fetch("https://jsonplaceholder.typicode.com/posts")
  .then(res=>res.json())
  .then(data=>console.log(data)) 
  .catch(error=>console.log("error dhorsi", error)) 
}
handleUser()


const num1=10;
const num2=20;
const result =num1+num2;
const responose = fetch("https://jsonplaceholder.typicode.com/posts")
.then(res=>res.json())
.then(data=>console.log(data))
console.log(result)
console.log('hellow')


const handleUser2 = async() =>{
  try{
    const response= await fetch("https://jsonplaceholder.typicode.com/posts");
  const data= await response.jsn();
  console.log(data)
  }
  catch{
    console.log("hello")
  }
  }
  handleUser2()
