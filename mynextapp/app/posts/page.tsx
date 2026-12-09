import React from 'react'

type Post ={
    id: number;
    title:string;
    body:string;
    
}

async function getPosts() : Promise<Post[]>{
    const res = await fetch("https://jsonplaceholder.typicode.com/posts",{
        cache: "no-store"
    })
    if(!res.ok){
        throw new Error("Failed to fetch posts")
    }return res.json()
}

const PostPage = async() => {
  const posts = await getPosts()
    return (
    <div>page</div>
  )
}

export default PostPage


