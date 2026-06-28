import { getDetailPost } from "@/lib/api";

interface PostId {
    params: {
        id: number
    }
}

async function page({params}:PostId) {
    const {id} = await params;
    const post = await getDetailPost(id);
    console.log(post)
    
  return (
    <div className="post-detail">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
    </div>
  )
}

export default page