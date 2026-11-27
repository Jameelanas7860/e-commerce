import axios from 'axios';
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { ShopContext } from '../context/ShopContext';

const Login = () => {
  
  const[currentstate , setcurrentstate] = useState('Login');
  const {token , setToken , navigate , backendUrl} = useContext(ShopContext);

  const [email , setEmail] = useState('');
  const [password , setPassword] = useState(''); 
  const [name, setName] = useState(''); 


  const onsubmithandler = async (e) => {
    e.preventDefault();
    try {
      if(currentstate === 'Sign Up'){

        const response = await axios.post(backendUrl + '/api/user/register', {name , email , password});
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem('token' , response.data.token);
        }else{
          toast.error(response.data.message); 
        }
      }
      else{
        const response = await axios.post(backendUrl + '/api/user/login', {email , password});
        if(response.data.success){
          setToken(response.data.token);
          localStorage.setItem('token' , response.data.token);
        }else{
          toast.error(response.data.message); 
        }
      }
          
    } catch (error) {
      console.log(error);
      toast.error(error.data.message);
    }
  }
  useEffect(() => {
    if(token){
      navigate('/');
    }
  }, [token, navigate]);

return (
    <form onSubmit={onsubmithandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto  mt-14 gap-4 text-gray-800 '>
      
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
     <p className='prata-regular text-3xl'>{currentstate}</p>
     <hr className='border-none h-0.5 w-8 bg-gray-800' />
      </div>
     {currentstate === 'Login' ? '' :<input onChange={(e)=>setName(e.target.value)} value={name} type="text" className='w-full py-2 border border-gray-800' placeholder='Enter your name'  required/>} 
      <input onChange={(e)=>setEmail(e.target.value)} value={email} type="email" className='w-full py-2 border border-gray-800' placeholder='Enter your e-mail'  required/>
      <input onChange={(e)=>setPassword(e.target.value)} value={password} type="password" className='w-full py-2 border border-gray-800' placeholder='Enter your password' required />
      <div className='w-full flex justify-between text-sm -mt-2'> 
            <p className='cursor-pointer'>Forgot your password?</p>
            {
              currentstate === 'Login'
              ? <p onClick={()=>setcurrentstate('Sign Up')} className='cursor-pointer'>Create account</p>
              : <p onClick={()=>setcurrentstate('Login')} className='cursor-pointer'>Login here </p>
            }
      </div>
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentstate === 'Login' ? 'Sign In' : 'Sign Up'}</button>
     </form>
  )
}

export default Login
