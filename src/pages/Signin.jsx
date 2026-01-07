import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef } from 'react';
import { Link } from 'react-router';
import { auth } from '../Firebase.config';

const Signin = () => {
const handleSubmit=(e)=>{
    e.preventDefault();
    const email=e.target.email.value;
    const password=e.target.password.value;
    signInWithEmailAndPassword(auth,email,password)
    .then(userCredential=>{
        console.log(userCredential.user)
    })
    .catch(error=>{
        console.log(error.message)
    })
}
// password reset handler
const emailRef=useRef(null);
const passreset=()=>{
    const email=emailRef.current.value
    // console.log(email);
    sendPasswordResetEmail(auth,email)
    .then(()=>{
        alert('Password reset email sent. Please check your inbox.')
    })
    .catch((error)=>{
        console.log(error.message)
    })
}
    return (
      <form onSubmit={handleSubmit}>
         <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Sign In</h1>
      <p className="py-6">
        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
        quasi. In deleniti eaque aut repudiandae et a id nisi.
      </p>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          <label className="label">Email</label>
          <input ref={emailRef} name='email' type="email" className="input" placeholder="Email" />
          <label className="label">Password</label>
          <input name='password' type="password" className="input" placeholder="Password" />
          <div onClick={passreset} ><a className="link link-hover">Forgot password?</a></div>
          <button className="btn btn-neutral mt-4">Sign In</button>
          <p>No Account? <Link to='/register' className='link link-hover text-blue-900'>Register</Link></p>
        </fieldset>
      </div>
    </div>
  </div>
</div>
      </form>
    );
};

export default Signin;