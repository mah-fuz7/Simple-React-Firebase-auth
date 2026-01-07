import { createUserWithEmailAndPassword, sendEmailVerification, updateProfile,  } from 'firebase/auth';
import React from 'react';
import { auth } from '../Firebase.config';
import { useState } from 'react';
import { FaEye, FaEyeLowVision } from "react-icons/fa6";
import { Link } from 'react-router';
const Register = () => {
  const[error,setError]=useState('')
  const[success,setSuccess]=useState(false)
  const[showPassword,setShowpassword]=useState(false)
  const[isChecked,setIsChecked]=useState(false)
  const cheaked=()=>{
    setIsChecked(!isChecked)
  }
const handleShowPassword =(e)=>{
  e.preventDefault();
  setShowpassword(!showPassword)
  console.log(showPassword)
}
   const handleRegister = (event) =>{
    event.preventDefault();
    setError('');
    setSuccess(false);
    const email=event.target.email.value
    const password=event.target.password.value
    const terms=event.target.terms.checked;
    if(!terms){
      setError('You must accept the terms and conditions to register.');
      return;
    }
    const passwordPatten=/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{6,}$/

    if(!passwordPatten.test(password)){
      setError('Password must contain at least one uppercase letter, one lowercase letter, and one special character.');
      return;
    }
          console.log(email,password); 
                 createUserWithEmailAndPassword(auth,email,password)
          
.then(result=>{
  console.log(result.user);
  setSuccess(true);
  // name and photo update can be added here
  const name=event.target.name.value;
  const imgUrl=event.target.imgUrl.value;
  console.log(name,imgUrl);
  updateProfile(result.user,{
    displayName:name,
    photoURL:imgUrl
  }).then(()=>{
    console.log('User profile updated successfully');
  }).catch(error=>{
    console.log(error.message);
  })
  // email verification can be added here
  sendEmailVerification(result.user)
  .then(()=>{
      event.target.reset();

    alert('Please verify your email address. A verification link has been sent to your email.')
  })

})
.catch(error=>{
  console.log(error.message);
  setError(error.message);
})
setIsChecked(false);

        }
        // password reset
    return (
      <div>
      
        <form  onSubmit={handleRegister}>
            <div className="hero bg-base-200 min-h-screen">
  <div className="hero-content flex-col ">
    <div className="text-center lg:text-left">
      <h1 className="text-5xl font-bold">Register now!</h1>
    </div>
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
      <div className="card-body">
        <fieldset className="fieldset">
          {/* email */}
          <label className="label">Email</label>
          <input type="email" className="input" placeholder="Email" name="email" />
          {/* name */}
          <label className="label">Name</label>
          <input type="text" className="input" placeholder="Name" name="name" />
          {/* img URL */}
          <label className="label">Image URL</label>
          <input type="text" className="input" placeholder="Image URL" name="imgUrl" />
          {/* password */}
          <label className="label" >Password</label>
          <div className='relative'>
                      <input type={showPassword?"text":"password"} className="input" placeholder="Password" name="password" />
                      <button onClick={handleShowPassword} className='absolute top-4 right-6 '>{showPassword ?<FaEyeLowVision />:<FaEye/>}</button>
          </div>
         <div className='flex items-center'>
           <input
           onClick={cheaked}
          name='terms'  
  type="checkbox"
  checked={isChecked?'checked':''}
  className="checkbox  border-indigo-600 bg-indigo-500 checked:border-orange-500 checked:bg-orange-400 checked:text-orange-800"
/> <span className="ml-2 ">Accept Terms and Conditions</span>
         </div>
          <button className="btn btn-neutral mt-4">Register</button>
          {
  error && <p className=' text-red-600'>{error}</p>
}
          {
  success && <p className=' text-green-600'>Registration successful!</p>
}
<p>Already have an account?<Link to='/signin' className='link link-hover text-blue-900'>Sign in</Link></p>
        </fieldset>
      </div>
    </div>
  </div>
</div>

        </form>
        </div>
    );
};

export default Register;