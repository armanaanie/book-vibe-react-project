import { toast } from 'react-toastify';
import { useLoaderData, useParams } from 'react-router';
import { useContext } from 'react';
import { BookContext } from '../../../context/BookContext';

const BookDetails = () => {
    const {bookId}= useParams();
    console.log(bookId,"bookid")
    const books= useLoaderData();
    console.log(books,"books are here")
    const expectedBook= books.find((book)=>book.bookId=== Number(bookId));
    console.log(expectedBook,"expected");
    const {bookName,publisher,category,review,rating,image,tags,totalPages,yearOfPublishing} = expectedBook;
   const {handleMarkasRead}= useContext(BookContext);
    const {handleMarkasWish}= useContext(BookContext)
   
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 bg-base-100 shadow-sm mx-auto container my-5">
  <figure className='flex items-center justify-center bg-base-200' >
    <img
      src={image} className='h-80'/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">{bookName}</h2>
    <p>By: {publisher}</p>
    <p className='border-y'>{category}</p>
    <p><span className='font-bold'>Review:</span>{review}</p>
    <div className='flex gap-4 py-3 border-b'><span className='font-bold'>Tags:</span>
        {
            tags.map((tag,ind)=>(
                <div key={ind} className='badge badge-ghost text-blue-500 '>{tag}</div>
            ))
        }
    </div>
    <div className='flex flex-col gap-5]'><div className='flex justify-between w-80'><span>Numbers of Pages:  </span><span className='font-bold'>{totalPages}</span></div><div className='flex justify-between w-80'><span>Publisher:   </span><span className='font-bold'>{publisher}</span></div><div className='flex justify-between w-80'><span>Year of Publishing:   </span><span className='font-bold'>{yearOfPublishing}</span></div><div className='flex justify-between w-80'><span>Rating:  </span><span className='font-bold'>{rating}</span></div></div>
    <div className="card-actions gap-3">
      <button className="btn btn-outline" onClick={()=>handleMarkasRead(expectedBook)}>Read</button>
      <button className="btn btn-primary" onClick={()=>handleMarkasWish(expectedBook)}>Wishlist</button>
    </div>
  </div>
</div>
    );
};

export default BookDetails;