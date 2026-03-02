import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    items: [],
    currentPage: 1,
    postsPerPage: 6
}

export const postsSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        setPosts: (state, action) =>{
            state.items = action.payload
        },

        setPage: (state, action) =>{
            state.currentPage = action.payload
        },

        removePost: (state, action) =>{
            state.items = state.items.filter((post) =>{
                post.id != action.payload
            });

            const totalPage = Math.ceil(state.items.length/state.postsPerPage)

            if(totalPage < state.currentPage){
                state.currentPage = totalPage || 1;
            }
        }

        
    }
})

export const { setPage, setPosts, removePost } = postsSlice.actions
export default postsSlice.reducer 