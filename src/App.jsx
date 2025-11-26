import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UtilityBar from "./components/Header/UtilityBar";
import Navbar from "./components/Header/Navbar";
import Home from "./pages/Home/Home";
import PremiumFooter from "./components/Footer/Footer";
import About from "./pages/about/About";
import Samples from "./pages/samples/Samples";
import MadeToOrder from "./pages/made/MadeToOrder";
import ShopRugsPage from "./pages/shoppage/ShopRugsPage";
import RugDetailsPage from "./pages/shoppage/RugDetailsPage";
import ContactPage from "./pages/extrapages/contact";
import FAQsPage from "./pages/extrapages/faqs";
import ReturnPolicyPage from "./pages/extrapages/ReturnPolicy";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <ScrollToTop />



      <UtilityBar />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/samples" element={<Samples />} />
        <Route path="/made-to-order" element={<MadeToOrder />} />
        <Route path="/shop" element={<ShopRugsPage />} />
         <Route path="/rug/:id" element={<RugDetailsPage />} />
         <Route path="/contact" element={<ContactPage />} />
         <Route path="/faqs" element={<FAQsPage />} />
         <Route path="/return-policy" element={<ReturnPolicyPage />} />
      </Routes>

      <PremiumFooter />
    </Router>
  );
}

export default App;
