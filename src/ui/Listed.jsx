import React from 'react';
import { useContext } from "react";
import { BookContext } from '../context/BookContext';
import { RiFileList2Fill } from "react-icons/ri";
import { Link } from 'react-router';

const Listed = ({book}) => {
    const {storedBooks,setStoredBooks}= useContext(BookContext);
    const {wishBooks,setWishBooks}=useContext(BookContext)
 const handleDtlButton=((id)=>{
    const updateBooks=storedBooks.filter(b=>b.bookId!==id);
    
setStoredBooks(updateBooks);
console.log(setStoredBooks)
//const updateBook= wishBooks.filter(b=>b.bookId !==id);
//setWishBooks(updateBook)
})  
const handleWishDltBtn=((id)=>{
    const updateBook= wishBooks.filter(b=>b.bookId!==id);
    setWishBooks(updateBook)
})
    return (
         <div className="flex bg-base-100  gap-12 my-5 mx-4 p-3 w-100% border-y border-gray-200">
<div className='flex  justify-center items-center bg-base-200 w-[300px]  '><img
      src={book.image} className='w-[100px]'/></div>
    
  
  <div className="flex flex-col item-center justify-center">
    <h2 className="font-bold">{book.bookName}</h2>
    <p>By: {book.author}</p>
  
    <div className='flex gap-4 py-3 '><p className='font-bold'>Tag:</p>
        {
          book.tags.map((tag,ind)=>(
                <div key={ind} className='badge badge-ghost text-blue-500 '>{tag}</div>
            ))
        }
    </div>
    <div className='flex gap-3 '><div><p> Pages:  {book.totalPages}</p></div><div className='flex gap-1 items-center'><RiFileList2Fill /><p>Publisher:{book.publisher}</p></div></div>
    
    <div className="flex gap-3 mt-3 items-center">
      <Link to={`/bookDetails/${book.bookId}` }><button className='btn btn-primary'>View Details</button> </Link>
     <div className="badge badge-soft badge-primary">Caregory:{book.category}</div>
     <div className="badge badge-soft badge-accent">Ratings:{book.rating}</div>
     <button className='btn btn-warning' onClick={()=>{handleDtlButton(book.bookId);handleWishDltBtn(book.bookId)}}>Remove</button>
    </div> </div>
  </div>

    );
};

export default Listed;