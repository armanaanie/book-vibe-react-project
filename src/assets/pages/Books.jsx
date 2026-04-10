import React from 'react';
import { useContext } from 'react';
import { BookContext } from '../../context/BookContext';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css'
import ListedReadBook from './ListedBooks/ListedReadBook';
import ListedWishbook from './ListedBooks/ListedWishbook';

const Books = () => {
     const {storedBooks,wishBooks,setStoredBooks,setWishBooks}= useContext(BookContext);
    
    return (
        <div>
          <h1 className='font-bold text-center my-3 text-2xl'>Books</h1> 
           <Tabs>
    <TabList>
      <Tab>Read Books</Tab>
      <Tab>Wishlist Books</Tab>
    </TabList>

    <TabPanel>
      <ListedReadBook storedBooks={storedBooks} setStoredBooks={setStoredBooks}></ListedReadBook>
    </TabPanel>
    <TabPanel>
      <ListedWishbook wishBooks={wishBooks} setWishBooks={setWishBooks}></ListedWishbook>
    </TabPanel>
  </Tabs>

        </div>
    );
};

export default Books;