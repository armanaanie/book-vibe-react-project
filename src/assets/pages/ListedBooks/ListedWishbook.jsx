import React, { useContext } from 'react';
import { BookContext } from '../../../context/BookContext';
import Listed from '../../../ui/Listed';
const ListedWishbook = () => {
    const {wishBooks}=useContext(BookContext);
    if(wishBooks.length==0){
        return( <div className="flex flex-col items-center justify-center h-[60vh] text-center gap-4">

     
      <div className="text-7xl">😞</div>

      
      <h1 className="text-2xl font-bold text-gray-700">
        No Data Found
      </h1>

    
      <p className="text-gray-500">
        Looks like there’s nothing here yet.
      </p>

     
    </div>)
    }
    else{
    return (
        <div>
        {wishBooks.map((book,bookId)=><Listed key={bookId} book={book}></Listed>)}
        </div>
    );}
};

export default ListedWishbook;