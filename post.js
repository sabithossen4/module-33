const handlePost = () =>{
  fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data=> displayPost(data));
}

const displayPost =(posts) =>{
  const postConainer = document.getElementById('postContainer');

  for (const post of posts){
    console.log(post);
    const div=document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
     <h1> ${post.title}</h1>
     <p> ${post.body} </p> 
     <button> Details </button>    `
    postConainer.appendChild(div)

  }
  
}

