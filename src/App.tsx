import { CartProvider } from './context/CartContext';
import AnnouncementBar from './components/AnnouncementBar/AnnouncementBar';
import Header from './components/Header/Header';
import Hero from './components/Hero/Hero';
import Benefits from './components/Benefits/Benefits';
import FeaturedProducts from './components/FeaturedProducts/FeaturedProducts';
import ShopByCategory from './components/ShopByCategory/ShopByCategory';
import Newsletter from './components/Newsletter/Newsletter';
import Footer from './components/Footer/Footer';
import CartDrawer from './components/CartDrawer/CartDrawer';

function App() {
  return (
    <CartProvider>
      <AnnouncementBar />
      <Header />
      <Hero />
      <Benefits />
      <FeaturedProducts />
      <ShopByCategory />
      <Newsletter />
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}

export default App;
