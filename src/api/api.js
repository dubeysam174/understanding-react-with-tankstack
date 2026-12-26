export const fetchPosts = async(pageNumber)=>{
    try {
        const res = await api.get(`/posts?start=${pageNumber}&limit=3`)
        return res.status == 200 ? res.data:[];
    } catch (error) {
        console.log(error);
    }
}


// this iis we are doing for the pagination...... if you are doing always use (useSearchParams) best practice


// we are deleting 

export const deletePost =(id)=>{
    return api.delete(`/posts/${id}`)
}