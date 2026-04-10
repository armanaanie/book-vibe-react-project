import React from 'react';
import { useContext } from 'react';
import { BookContext } from '../../../context/BookContext';
import Listed from '../../../ui/Listed';
const ListedReadBook = () => {
    const {storedBooks}= useContext(BookContext);
    
    if(storedBooks.length==0){
        return( <div className="flex flex-col items-center justify-center h-[60vh] text-center gap-4">

      {/* Sad Emoji */}
      <div className="text-7xl">😞</div>

      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-700">
        No Data Found
      </h1>

      {/* Subtitle */}
      <p className="text-gray-500">
        Looks like there’s nothing here.
      </p>

      

    </div>)
    }  
    else{
    return (
        <div className='flex flex-col'>
           {
            storedBooks.map((book,bookId)=><Listed key={bookId} book={book}></Listed>)
           }
        </div>
    );}
};

export default ListedReadBook;