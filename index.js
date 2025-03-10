const LoadUser = () => {
  fetch ("https://jsonplaceholder.typicode.com/users")
  .then(respon=>respon.json())
  .then(data=> showUser(data))
}

const showUser = (u)=>{
 const userContainer= document.getElementById('users');
 for(const user of u){
  const list= document.createElement('li');
  list.innerText= user.name;
  userContainer.appendChild(list);
  // console.log(list)
 }
}