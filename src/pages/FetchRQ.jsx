import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetchPosts } from '../api/api';


const FetchRQ = () => {

  // for doing pagination you opt many things ...
  const [pageNumber,setPageNumber]=useState(0);

  const getPostsData=async()=>{
    try {
       const res= await fetchPosts();
       return res.status ==200? res.data :[];

    } catch (error) {
      console.log(error)
    }
  }

  const {data,isLoading,isError,error }= useQuery({              // out of the box gives these benefits in the useQuery ....
    queryKey: ['posts',pageNumber],                                         //work as usestate,
    queryFn: fetchPosts(pageNumber),                                  //work as a useEffect...
    // gcTime:1000,                                          // it is used to define time for caching .... and also it stores but to store dynamic data it call api ..
    // staleTime:5000,                                          // after this 5 sec data will be stale not fresh... after that it will be called api ...
  })

  // using mutation function to delete the post

  // conditional rendering based on the loading , error,posts data...                                                                        
  if(isLoading) return <p> Loading....</p>
  if(isError) return <p> somwthing went wrong....</p>
  return (
    <>
    <div>
      FetchRQ
    </div>

    <div>
      <button onClick={ ()=>setPageNumber((prev)=>prev+1)}> prev</button>
      <h2> buttons</h2>
      <button onClick={ ()=>setPageNumber((prev)=>prev+1)}> Next</button>

    </div>
    </>
  )
}

export default FetchRQ
