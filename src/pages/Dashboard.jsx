import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {

    const [lista, setLista] = useState([])

    const navigate = useNavigate()

    const fetchUsers = () => {
        axios.get('https://jsonplaceholder.typicode.com/users').then((res) => {
            console.log('fetchusers data ', res.data)
            setLista(res.data)
        }).catch((err) => {
            console.log('error en fetchusers ', err)
        })
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <>
        <h1>Users</h1>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '16px',
                padding: '20px',
                width: '100%',
            }}>
                {lista.map((user) => (
                    <div key={user.id} onClick={() => { navigate(`/user/${user.id}`) }} style={{
                        border: '1px solid #2c2c2cff',
                        borderRadius: '8px',
                        padding: '16px',
                        boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
                        cursor: 'pointer'
                    }}>
                        <h3>{user.username}</h3>
                        <h3>{user.name}</h3>
                        <h3>{user.email}</h3>
                    </div>
                ))}
            </div>
        </>

    )
}
