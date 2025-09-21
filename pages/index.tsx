import React from 'react';
import { useRouter } from 'next/router';


const Home: React.FC = () => {
  const router=useRouter()

  return (
    <div className='flex flex-col items-center justify-center mt-20 space-y-5'>
      <h1 className='text-4xl font-serif'>Welcome to Shop Here!</h1>
      <p className='text-lg font-sans'>Your one-stop shop for everything.</p>
      <button className='bg-blue-400 p-3 rounded-md text-white' onClick={()=>router.push("/products")}>Explore</button>
    </div>
  );
};

export default Home;