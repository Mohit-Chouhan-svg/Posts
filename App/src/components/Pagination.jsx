import { useDispatch, useSelector } from "react-redux"
import { setPage } from "../features/postsSlice";

function Pagination({total}){
    const dispatch = useDispatch();
    const { currentPage, postsPerPage } = useSelector((state) => state.posts)

    const totalPages = Math.ceil(total/postsPerPage)
    if(totalPages < 1) return null;


    return <div className="Pagination">
        <button disabled = {currentPage == 1}
        onClick={() => dispatch(setPage(currentPage + 1))}>Prev</button>

        {[...Array(totalPages)].map((_, i)=>{
            const page = i+1
            return (
                <button key={page}
                 onClick={() => dispatch(setPage(page))}
                 className={page === currentPage ? "active" : ""}>{page}</button>
            )
        })}

        <button disabled = {currentPage == totalPages}
        onClick={() => dispatch(setPage(currentPage + 1))}> Next </button>

    </div>
}

export default Pagination