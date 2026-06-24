import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar  from './components/Navbar';
import Footer  from './components/Footer';
import Home    from './pages/Home';
import Gram    from './pages/Gram';
import Shiksha from './pages/Shiksha';
import Krishi  from './pages/Krishi';
import Vikas   from './pages/Vikas';
import Samachar from './pages/Samachar';
import Gallery  from './pages/Gallery';
import Sampark  from './pages/Sampark';

// Scroll to top on route change
function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollReset />
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/gram"     element={<Gram />} />
        <Route path="/shiksha"  element={<Shiksha />} />
        <Route path="/krishi"   element={<Krishi />} />
        <Route path="/vikas"    element={<Vikas />} />
        <Route path="/samachar" element={<Samachar />} />
        <Route path="/gallery"  element={<Gallery />} />
        <Route path="/sampark"  element={<Sampark />} />

        {/* 404 */}
        <Route path="*" element={
          <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-[#f7fbf2]">
            <div className="text-7xl mb-6">🌾</div>
            <h1 className="font-['Yatra_One'] text-[40px] text-[#181d18] mb-4">पृष्ठ नहीं मिला</h1>
            <p className="text-[#40493e] mb-8">आप जिस पृष्ठ को खोज रहे हैं, वह उपलब्ध नहीं है।</p>
            <a href="/" className="px-8 py-3 bg-[#0C6124] text-white rounded-xl font-semibold hover:bg-[#1d6c2e] transition-colors">
              होम पर जाएं
            </a>
          </div>
        } />
      </Routes>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
