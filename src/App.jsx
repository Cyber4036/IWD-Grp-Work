import { Route, Routes } from 'react-router';
import AppShell from './layout/AppShell';
import OverviewPage from './pages/OverviewPage';
import ComponentsPage from './pages/ComponentsPage';
import EventsPage from './pages/EventsPage';
import FormsPage from './pages/FormsPage';
import RoutingPage from './pages/RoutingPage';
import MemoPage from './pages/MemoPage';
import RegistrationPage from './pages/RegistrationPage';

import Home from './exercises/routing/Home';
import About from './exercises/routing/About';
import Contact from './exercises/routing/Contact';
import NotFound from './exercises/routing/NotFound';
import { ProductDetail, ProductList } from './exercises/routing/Products';
import { BlogHome, BlogLayout, BlogPost } from './exercises/routing/Blog';

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<OverviewPage />} />
        <Route path="components" element={<ComponentsPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="forms" element={<FormsPage />} />

        {/* Section 4: Routing (Q16–Q20) nested inside unified presentation shell */}
        <Route path="routing" element={<RoutingPage />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="products" element={<ProductList />} />
          <Route path="products/:productId" element={<ProductDetail />} />
          <Route path="blog" element={<BlogLayout />}>
            <Route index element={<BlogHome />} />
            <Route path=":slug" element={<BlogPost />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="memo" element={<MemoPage />} />
        <Route path="registration" element={<RegistrationPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
