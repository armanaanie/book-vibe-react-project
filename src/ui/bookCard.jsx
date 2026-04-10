import React from 'react';
import { Link } from 'react-router';
import { FaRegStar } from "react-icons/fa";
const BookCard = ({book}) => {
    
    return (
        
            <Link to={`/bookDetails/${book.bookId}`} className="card bg-base-100 w-96 shadow-sm">
  <figure className='bg-base-200 p-2'>
    <img
      src={book.image} className='h-50   shadow-2xl' />
  </figure>
  <div className="card-body">
    <div className='flex justify-between items-center'> 
        {
           book.tags.map((tag,ind)=>(
<div key={ind} className="badge badge-outline badge-success">{tag}</div>
            ))
        } </div>
    <h2 className="card-title">
      {book.bookName}
     
    </h2>
    <p>By:{book.publisher}</p>
    <div className="card-actions justify-between">
      <div className="font-medium">{book.category}</div>
      <div className="flex gap-2 items-center">{book.rating} <FaRegStar /></div>
    </div>
  </div>
</Link>
    
    );
};

export default BookCard;