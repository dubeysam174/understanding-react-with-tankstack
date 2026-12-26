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

  const {data}= useQuery({
    queryKey: ['posts'],                                         //work as usestate,
    queryFn: getPostsData,                                       //work as a useEffect...
  })
  return (
    <div>
      FetchRQ
    </div>
  )
}

export default FetchRQ
