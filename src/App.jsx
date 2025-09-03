import { Route, Routes } from 'react-router-dom';
import { useEffect, useState } from 'react';
import './App.css';
import Login from './Components/Pages/Login';
import Product from './Components/Pages/product';
import Details from './Components/Pages/Details';
import MyForm from './Components/Pages/MyForm';
import axios from 'axios';


function App() {

  return (
    <>
    <div className="App">
       <Routes>
         <Route path='/' element={<Login/>} />
         <Route path='/product' element={<Product/>}/>
         <Route path="/product/:id" element={<Details />} />
         <Route path='/form' element={<MyForm/>}/>
       </Routes>
     </div>
      
    </>
  )
}

export default App
