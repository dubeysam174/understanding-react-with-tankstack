import React from 'react'
import { useQuery } from '@tanstack/react-query'


const FetchRQ = () => {

  const getPostsData=async()=>{
    try {
       const res= await fetchPosts();
       return res.status ==200? res.data :[];

    } catch (error) {
      console.log(error)
    }
  }

  const {data,isLoading,isError}= useQuery({
    queryKey: ['posts'],                                         //work as usestate,
    queryFn: getPostsData,                                       //work as a useEffect...
  })

  // conditional rendering based on the loading , error,posts data...
  if(isLoading) return <p> Loading....</p>
  if(isError) return <p> somwthing went wrong....</p>
  return (
    <div>
      FetchRQ
    </div>
  )
}

export default FetchRQ
