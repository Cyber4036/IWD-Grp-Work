import { Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';
import NotFound from './components/NotFound';
import MemoPage from './components/MemoPage';
import FormsPage from './components/FormsPage';
import { ProductDetail, ProductList } from './components/Products';
import { BlogHome, BlogLayout, BlogPost } from './components/Blog';

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/memo" element={<MemoPage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<BlogLayout />}>
          <Route index element={<BlogHome />} />
          <Route path=":slug" element={<BlogPost />} />
        </Route>
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
