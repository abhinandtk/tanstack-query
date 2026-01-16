
import {useQuery} from '@tanstack/react-query'

export default function Posts() {
 const fetchPosts=async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/posts")
    if(!response.ok){throw new Error("Error fetching data")}
    return response.json()
  }

  const {data,isLoading,error}=useQuery({queryKey:['posts'],queryFn:fetchPosts,staleTime:5000})

  if(isLoading) return <h2>Loading...</h2>

  if(error) return <h2>Error fetching data {error.message}</h2>

  return (
    <>
    {data?.map((post:any)=>(
      <div key={post?.id}>
        <h2>{post?.title}</h2>
        <p>{post?.body}</p>
      </div>
    ))}
    </>
  )
}
