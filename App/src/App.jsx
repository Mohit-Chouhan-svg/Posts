import { useDispatch } from 'react-redux'
import { useEffect } from 'react'
import './App.css'
import { setPosts } from './features/postsSlice'
import PostsPage from './components/PostsPage'

function App() {
  const dispatch = useDispatch()
  useEffect(() =>{
    const fetchPost = async () =>{
      const res = await fetch("https://jsonplaceholder.typicode.com/posts")
      const data = await res.json();
      dispatch(setPosts(data));
    }
    fetchPost()
  }, [dispatch])

  return (
    
    <PostsPage/>
  )
}

export default App
