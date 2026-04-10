import React from 'react';
import { createContext } from 'react';
import { useState } from 'react';
import { toast } from 'react-toastify';
export const BookContext= createContext()
const BookProvider = ({children}) => {
     const [storedBooks,setStoredBooks]= useState([]);
     const [wishBooks,setWishBooks]= useState([]);
     const handleMarkasRead =(currentBook)=>{
 console.log("you clicked perfectly");
 const isExistBook= storedBooks.find(book=>book.bookId== currentBook.bookId);
 if(isExistBook){
    toast.warning("The book is already exist")
 }
 else{
    setStoredBooks([...storedBooks,currentBook]);
    toast.success(`${currentBook.bookName} is add to addlist.`)
 }
console.log(storedBooks,"storedbooks")   
}
 const handleMarkasWish =(currentBook)=>{
 console.log("you clicked perfectly");
 const isExistBook= wishBooks.find(book=>book.bookId===currentBook.bookId);
 if(isExistBook){
    toast.warning("The book is already exist")
 }
 else{
   setWishBooks([...wishBooks,currentBook]);
    toast.success(`${currentBook.bookName} is add to wishlist.`)
 }
console.log(wishBooks,"wishBooks")   
}
    const data={
        storedBooks,setStoredBooks,handleMarkasWish,handleMarkasRead,wishBooks,setWishBooks
    }
    console.log(data)
    return (
        <BookContext.Provider value={data}>{children}</BookContext.Provider>
        )    ;
};

export default BookProvider;