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

  const {data,isLoading,isError,error }= useQuery({              // out of the box gives these benefits in the useQuery ....
    queryKey: ['posts'],                                         //work as usestate,
    queryFn: getPostsData,                                  //work as a useEffect...
    gcTime:1000,                                          // it is used to define time for caching .... and also it stores but to store dynamic data it call api ..
    staleTime:5000,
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
