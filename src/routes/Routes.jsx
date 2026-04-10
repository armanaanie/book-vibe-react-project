import MainLayout from '../layout/Mainlayout';
import HomePage from '../assets/pages/HomePage';
import Books from '../assets/pages/Books';
import { createBrowserRouter } from "react-router";
import ErrorPage from '../assets/pages/ErrorPage';
import PageToRead from '../assets/pages/PageToRead';
import BookDetails from "../assets/pages/BookDetails/BookDetails"
export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children:[{
      index:true,
      Component: HomePage,
    },
  {
    path: "/books",
    Component:Books,
    loader: ()=> fetch("/booksData.json")
  },
{
    path:"/page-to-read",
    Component:PageToRead
},
{
    path:"/bookDetails/:bookId",
    Component:BookDetails,
    loader: ()=> fetch("/booksData.json")
},
],
  errorElement:<ErrorPage/>
  }
  
  
]);

 