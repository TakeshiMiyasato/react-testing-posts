import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

export default function User() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [user, setUser] = useState({})
    const [posts, setPosts] = useState([])

    const fetchUser = () => {
        axios.get(`https://jsonplaceholder.typicode.com/users/${id}`).then((res) => {
            console.log('fetchuser data ', res.data)
            setUser(res.data)
        }).catch((err) => {
            console.log('error en fetchuser ', err)
        })
    }

    const fetchPosts = () => {
        axios.get(`https://jsonplaceholder.typicode.com/posts?userId=${id}`).then((res) => {
            console.log('fetchPosts data ', res.data)
            setPosts(res.data)
        }).catch((err) => {
            console.log('error en fetchPosts ', err)
        })
    }

    useEffect(() => {
        fetchPosts()
        fetchUser()
    }, [])


    return (
        <div>
            <h1>{user.name}</h1>
            <h2 style={{marginTop: '-20px'}}>{user.username}</h2>
            <h2 style={{marginTop: '-20px'}}>{user.email}</h2>
            <h2 style={{marginTop: '50px'}}>Posts by {user.username}</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px',
                padding: '20px',
                width: '100%',
            }}>
                {posts.map((post) => (
                    <div key={post.id} onClick={() => { navigate(`/post/${post.id}`) }} style={{
                        border: '1px solid #2c2c2cff',
                        borderRadius: '8px',
                        padding: '16px',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        cursor: 'pointer'
                    }}>
                        <h2>{post.title}</h2>
                    </div>
                ))}
            </div>
        </div>
    )
}
