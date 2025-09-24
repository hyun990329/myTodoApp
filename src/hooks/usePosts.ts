// hook : useState, useMemo, useEffect
import type { Post } from "@/types/api";
import { useEffect, useState } from "react";


function usePosts() {
  const [posts, setposts] = useState<Post[]>([])
  // 처음 로딩 될 때만 useEffect 를 실행 (fetch 로...)
  const [loading, setLoading] = useState(true)
  useEffect(() =>{
    const fetchPosts = async () => {
      try {
        const res = await fetch ('https://jsonplaceholder.typicode.com/posts')
        const data:Post[] = await res.json()
        setposts(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    fetchPosts()
  }, [loading])
  return {posts, loading}
}
export default usePosts