import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { auth } from "../../_auth_terms_";

const Register = () => {
    const [user ,setUser] = useState(null)
    const handelRegister = e =>{
        e.preventDefault()
        const mail = e.target.email.value
        const password = e.target.password.value
        // console.log(mail,password);
        // setUser({name:mail,
        //         password:password
        // })
        // create user 
        createUserWithEmailAndPassword(auth,mail,password)
        .then((user)=>{
          console.log(user);
        })
        .catch(error =>console.log(error))
    }
  return (
    <>
    <div className="max-w-sm border p-4 mt-20 mx-auto">
              <form onSubmit={handelRegister}>
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
          <legend className="fieldset-legend">Register your account</legend>

          <label className="label">Email</label>
          <input type="email" name="email" className="input" placeholder="Email" />

          <label className="label">Password</label>
          <input type="password" name="password" className="input" placeholder="Password" />

          <button className="btn btn-neutral mt-4">Login</button>
        </fieldset>
      </form>
    </div>
        <div>
            <h1>user name : {user?.name}</h1>
            <h1>user password : {user?.password}</h1>
        </div>
    </>
  );
};

export default Register;
