import { Routes, Route } from "react-router";
import './App.css'
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/NotFound'
import Navbar from "./components/Navbar";
import { ProductDetail, ProductList } from "./components/Products";
import { BlogHome, BlogLayout, BlogPost } from "./components/Blog";


function App() {
  
  return (
    // <div>Hello World</div>
    <>
      <Navbar></Navbar>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact />}/>
        <Route path="/blog" element={<BlogLayout/>}>
          <Route index element={<BlogHome/>}></Route>
          <Route path=":slug" element={<BlogPost/>}></Route>
        </Route>
        <Route path="/Products" element={<ProductList/>}/>
        <Route path="/Products/:productId" element={<ProductDetail/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
    
  )
}

export default App
