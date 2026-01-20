import React, { Fragment, useState } from 'react'

const User = () => {
    const [user, setUser] = useState([
        {"id":1, "Name":"Gowri"},
        {"id":2, "Name":"Deva"},
        {"id":3, "Name":"Dharsan"}
    ])
  return (
    <Fragment>
        {
            user.map((user)=>{
                return(
                    <p key={user.id}> {user.id} : {user.Name}</p>
                )
            })
        }
    </Fragment>
  );
}

export default User;