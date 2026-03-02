import { useDispatch } from "react-redux"
import { removePost } from "../features/postsSlice"

function PostCard({post}){
    const dispatch = useDispatch()

    return <div className="card">
        <button className="close"
        onClick={() => dispatch(removePost(post.id))} >X</button>

        <h3>{post.title}</h3>
        <p>{post.body.substring(0, 90)}...</p>

        <img
        src={`https://picsum.photos/300/200?random=${post.id}`}
        alt="post"
      />
    </div>
}

export default PostCard