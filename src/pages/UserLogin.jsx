import React, { Fragment, useState } from 'react'

const UserLogin = () => {
    const [user, setUser] = useState({
        userName: '',
        email: '',
        password: '',
        confirmPass: ''
    })

    const [posts, setPosts] = useState([
        { id: 1, postName: "post1", author: "Deva" },
        { id: 2, postName: "post2", author: "gowri" },
        { id: 3, postName: "post3", author: "abi" }
    ]);

    const userDetails = (e) => {
        setUser(prev => (
            { ...prev, [e.target.id]: e.target.value }
        ))
        console.log(user);
    }

    const Child = () => {   
        const [names, setName] = useState(["Gowri", "Shankar", "Deva", "Abi"])
        return (
            <Fragment>
                {/* {
                    names.map((variable, idx) => {
                        return (
                            <p key={idx}>{variable}</p>
                        )
                    })
                } */}

                {
                    Object.keys(user).map((key, idx) => {
                        return (
                            <p key={idx}>{key}: {user[key]}</p>
                        )
                    })
                }
            </Fragment>
        );
    }

    const ShowPost = () => {
        return (
            <Fragment>
                {
                    posts.map((post) => {
                        return (
                            <div key={post.id} style={{ border: '2px solid black', margin: "10px", padding: "10px" }}>
                                <h1>{post.postName}</h1>
                                <p>id: {post.id}</p>
                                <p>Author: <b>{post.author}</b></p>
                            </div>
                        )
                    })
                }
            </Fragment>
        )
    }

    return (
        <form>
            <h1>WEATHER APPLICATION</h1>
            <div>
                <input type='text' name='userName' id='userName' placeholder='Name' onChange={(e) => userDetails(e)} />
            </div>
            <div>
                <input type='email' name='email' id='email' placeholder='Email' onChange={(e) => userDetails(e)} />
            </div>
            <div>
                <input type='password' name='password' id='password' placeholder='Password' onChange={(e) => userDetails(e)} />
            </div>
            <div>
                <input type='password' placeholder='ConfirmPassword' name='confirm' id='confirmPass' onChange={(e) => userDetails(e)} />
            </div>
            <input type="submit" id='submit' onClick={(e) => {
                e.preventDefault();
                showDetails()
            }} />

            <ShowPost />
        </form>
    )
}

export default UserLogin;