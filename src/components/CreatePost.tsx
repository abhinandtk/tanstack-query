import { useMutation,useQueryClient } from "@tanstack/react-query";
import React, { useState, type FormEvent } from "react";
const createPost = async (newPost: { title: string,body: string }) => {
  const respone = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(newPost),
  });
  return respone.json();
};
export default function CreatePost() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();
  const {mutate}=useMutation({
    mutationFn:createPost,
    onSuccess:()=>{
        queryClient.invalidateQueries({queryKey:["posts"]})
    },
    onMutate:async(newPost)=>{
      await queryClient.cancelQueries({queryKey:["posts"]});
      const previousPosts=queryClient.getQueryData(["posts"]);
      queryClient.setQueryData(["posts"],(old:any)=>[
        ...old,
        {id:Date.now(),...newPost}
      ])
      return {previousPosts};
    },
    onError:(err,newPost,context:any)=>{
      queryClient.setQueryData(['posts'],context?.previousPosts)
    }
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    mutate({title,body:"This is a new post"});
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Post title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button type="submit">Create Post</button>
      </form>
    </>
  );
}
