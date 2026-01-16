
import {useQuery} from '@tanstack/react-query'

const fetchPosts=async(id:number)=>{
    const response=await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    if(!response.ok){throw new Error("Error fetching data")}
    return response.json()
  }

export default function PostById({id}: {id: number}) {
 

  const {data,isLoading,error}=useQuery({queryKey:['posts',id],queryFn:()=>fetchPosts(id),staleTime:5000})

  if(isLoading) return <h2>Loading...</h2>

  if(error) return <h2>Error fetching data {error.message}</h2>

  return (
    <>
    {data && (
      <div>
        <h2>{data?.title}</h2>  
        <p>{data?.body}</p>
      </div>
    )}
    </>
  )
}
