import React from 'react';
import heroImg from '../pictures/pngwing 1.png'
const Banner = () => {
    return (
       <div className="hero bg-base-200 min-h-screen my-20 container mx-auto" >
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={heroImg}
    />
    <div className='mr-30'>
      <h1 className="text-5xl my-7 font-bold">Books to freshen up <br />your bookshelf</h1>
      
      <button className="btn btn-primary bg-blue-500 ">Get Started</button>
    </div>
  </div>
</div>
    );
};

export default Banner;