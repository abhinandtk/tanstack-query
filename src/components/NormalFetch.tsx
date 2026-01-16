import React, { useState, useEffect } from 'react'

export default function NormalFetch() {
  const [data, setData] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch("https://jsonplaceholder.typicode.com/posts");
      const jsonData = await response.json();
      setData(jsonData);
      console.log(jsonData);
    }
    fetchData();
  }, []);

  return (
    <div>{data?.map((post:any)=>(
        <div key={post?.id}>
            <h2>{post?.title}</h2>
            <p>{post?.body}</p>
        </div>
    ))}</div>
  )
}
