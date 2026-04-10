import React from 'react';
import { use } from 'react';
import BookCard from '../../ui/bookCard';
const bookPromise=fetch("/booksData.json").then(res=>res.json())
const AllBooks = () => {
    const books= use(bookPromise);
    console.log(books)
    return (
        <div className='container'>
            <h2 className='font-bold text-2xl text-center'>Books</h2>
<div className='grid grid-cols-1  place-items-center md:grid-cols-2 lg:grid-cols-3 gap-4 '>
            {books.map((book,bookId)=>{
                return <BookCard key={bookId} book={book}></BookCard>

            })}</div>
        </div>
    );
};

export default AllBooks;