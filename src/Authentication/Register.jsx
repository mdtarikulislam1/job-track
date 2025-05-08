import React, { use, useEffect } from 'react';
import { Auth } from '../Firebase/AuthContext';
import { useNavigate } from 'react-router';


const Register = () => {
   useEffect(() => {
      document.title = 'Register';
    }, []);
  const navigate = useNavigate();
 const {createUser,setUser}=use(Auth)
  const handleregister=(e)=>{
    e.preventDefault()
    const email = e.target.email.value
    const password = e.target.password.value
    createUser(email,password).then((result)=>{
      const user = result.user
      setUser(user)
      navigate('/');
    }).catch((error) => {
      // const errorCode = error.code;
      const errorMessage = error.message;
      alert(errorMessage)
      // ..
    });
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">Create an Account</h2>
        
        <form onSubmit={handleregister} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
             name='name'
              type="text"
              placeholder="Your name"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
            name='email'
              type="email"
              placeholder="Your email"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
             name='password'
              type="password"
              minLength={6}
              placeholder="Your password"
              className="w-full border border-gray-300 px-4 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
       
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
          Register
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 mb-2">or</p>
          <button
            className="w-full flex items-center justify-center gap-2 bg-red-500 text-white py-2 rounded hover:bg-red-600 transition"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.35 11.1H12v2.9h5.4c-.5 2-2.3 3.5-5.4 3.5a6.001 6.001 0 0 1 0-12c1.6 0 3.1.6 4.2 1.7l2.3-2.3C16.9 2.9 14.6 2 12 2a10 10 0 1 0 0 20c5.5 0 10-4.5 10-10 0-.6-.1-1.2-.2-1.8z" />
            </svg>
            Continue with Google
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register;

