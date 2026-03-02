import { useSelector } from "react-redux"
import PostCard from "./PostCard";
import Pagination from "./Pagination";

function PostsPage(){
    const { items, currentPage, postsPerPage } = useSelector((state) => state.posts)

    const startIndex = (currentPage - 1) * postsPerPage;

    const visiblePosts = items.slice(startIndex, startIndex + postsPerPage)


    return <div className="container">
        <div className="grid">{visiblePosts.map((post) => {
            return <PostCard key={post.id} post = {post}/>
        })}</div>

        <Pagination total = {items.length}/>
    </div>
}

export default PostsPage