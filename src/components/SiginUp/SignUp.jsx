// import { createUserWithEmailAndPassword } from 'firebase/auth';
// import React, { useState } from 'react';
// import { auth } from '../../_auth_terms_';

// const SignUp = () => {
//     const [errorMsg , setErrorMsg] = useState(null)
//     const handleSignUp = (e) =>{
        
//         e.preventDefault()
//         const email = e.target.email.value
//         const password = e.target.password.value
//     //    create user 
//         createUserWithEmailAndPassword(auth,email,password)
//         .then((result)=>
//         {
//             console.log(result);
//         })
//         .then(error => {
//             setErrorMsg(error.message)
//             console.log(errorMsg);
//         })
//     }
//     return (
//     <div className="card bg-base-100 w-full border-4 border-[#a1bee3] mx-auto mt-20 py-10 max-w-sm shrink-0 shadow-2xl">
//       <div className="card-body">
//         <h1 className="text-5xl font-bold">Login now!</h1>
//         <form className="fieldset" onSubmit={handleSignUp}>
//           <label className="label">Email</label>
//           <input type="email" name='email' className="input" placeholder="Email" />
//           <label className="label">Password</label>
//           <input type="password" name='password' className="input" placeholder="Password" />
//           <div><a className="link link-hover">Forgot password?</a></div>
//           <button className="btn btn-neutral mt-4">Login</button>
//         </form>
//         {
//             errorMsg && <p className='text-red-400'>{errorMsg}</p>
//         }
//       </div>
//     </div>
//     );
// };

// export default SignUp;




import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../_auth_terms_';
import { FaRegEyeSlash } from "react-icons/fa6";
import { IoEyeSharp } from 'react-icons/io5';

const SignUp = () => {

    // State to store Firebase error messages
    const [errorMsg, setErrorMsg] = useState('');
    const [show,setShow] = useState(false)

    // Handle signup form submission
    const handleSignUp = (e) => {
        e.preventDefault();

        // Get email and password from form
        const email = e.target.email.value;
        const password = e.target.password.value;

        // Clear previous error message
        setErrorMsg('');

        // Create a new user with Firebase Authentication
        createUserWithEmailAndPassword(auth, email, password)
            .then((result) => {
                // Signup successful
                console.log('User created successfully:', result.user);

                // Clear error message
                setErrorMsg('');
            })
            .catch((error) => {
                // Handle Firebase authentication errors
                console.log('Signup error:', error.code);

                // Show user-friendly error messages
                if (error.code === 'auth/email-already-in-use') {
                    setErrorMsg('This email is already registered!');
                }
                else if (error.code === 'auth/weak-password') {
                    setErrorMsg('Password should be at least 6 characters!');
                }
                else if (error.code === 'auth/invalid-email') {
                    setErrorMsg('Please enter a valid email address!');
                }
                else {
                    setErrorMsg(error.message);
                }
            });
    };

    return (
        <div className="card bg-base-100 w-full border-4 border-[#a1bee3] mx-auto mt-20 py-10 max-w-sm shrink-0 shadow-2xl">

            <div className="card-body">

                {/* Signup heading */}
                <h1 className="text-5xl font-bold">
                    Sign Up Now!
                </h1>

                {/* Signup form */}
                <form className="fieldset" onSubmit={handleSignUp}>

                    {/* Email field */}
                    <label className="label">Email</label>
                    <input
                        type="email"
                        name="email"
                        className="input"
                        placeholder="Email"
                        required
                    />

                    {/* Password field */}
                    <label className="label">Password</label>
                    <div className='relative'>
                        <input
                        type={show?'text':'password'}
                        name="password"
                        className="input"
                        placeholder="Password"
                        required
                    />
                    <button
                    onClick={()=>{setShow(!show)}}
                    className='btn btn-ghost absolute right-2'>
                        {
                            show? <FaRegEyeSlash></FaRegEyeSlash> : <IoEyeSharp />
                        }
                    </button>  
                    </div>

                    {/* Submit button */}
                    <button
                        type="submit"
                        className="btn btn-neutral mt-4"
                    >
                        Sign Up
                    </button>

                </form>

                {/* Display error message if an error occurs */}
                {
                    errorMsg && (
                        <p className="text-red-500 text-sm mt-3">
                            {errorMsg}
                        </p>
                    )
                }

            </div>
        </div>
    );
};

export default SignUp;
