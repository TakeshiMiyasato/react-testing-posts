import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Post() {

    const { id } = useParams()

    const [post, setPost] = useState({})
    const [comments, setComments] = useState([])
    const [user, setUser] = useState({})

    const fetchPost = () => {
        axios.get(`https://jsonplaceholder.typicode.com/posts/${id}`).then((res) => {
            console.log('fetchPostsdata ', res.data)
            setPost(res.data)
            fetchUser(res.data.userId)
        }).catch((err) => {
            console.log('error en fetchPost ', err)
        })
    }

    const fetchUser = (userId) => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${userId}`).then((res) => {
            console.log('fetchuser data ', res.data)
            setUser(res.data)
        }).catch((err) => {
            console.log('error en fetchuser ', err)
        })
    }


    const fetchComments = () => {
        axios.get(`https://jsonplaceholder.typicode.com/comments?postId=${id}`).then((res) => {
            console.log('fetchComments data ', res.data)
            setComments(res.data)
        }).catch((err) => {
            console.log('error en fetchComments ', err)
        })
    }

    useEffect(() => {
        fetchPost()
        fetchComments()
    }, [])


    return (
        <div>
            <h1>{post.title}</h1>
            <h3>{user.name}</h3>
            <p>
                {post.body}
            </p>
            <h2 style={{ marginTop: '50px', marginBottom: '-10px'}}>Comments</h2>
            <div style={{
                display: 'grid',
                gap: '16px',
                padding: '20px',
                width: '100%',
            }}>
                {comments.map((comment) => (
                    <div key={comment.id} style={{
                        border: '1px solid #2c2c2cff',
                        borderRadius: '8px',
                        padding: '16px',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        cursor: 'pointer'
                    }}>
                        <h2>{comment.name}</h2>
                        <p>
                            {comment.body}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    )
}
