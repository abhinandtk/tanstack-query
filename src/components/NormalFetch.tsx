import React, { useState } from 'react'

export default async function NormalFetch() {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
  return (
    <div>{data?.map((post:any)=>(
        <div key={post?.id}>
            <h2>{post?.title}</h2>
            <p>{post?.body}</p>
        </div>
    ))}</div>
  )
}
