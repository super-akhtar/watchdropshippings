import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MarqueeBanner from "@/components/MarqueeBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import BrandValues from "@/components/BrandValues";
import Footer from "@/components/Footer";
import ProductSlider from "@/components/ProductSlider";
import { getFeaturedProducts } from "@/sanity/lib/queries";

export default async function HomePage() {
  const { products, isFallback } = await getFeaturedProducts();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <MarqueeBanner />
        <FeaturedProducts products={products} isFallback={isFallback} />
        <ProductSlider products={products} isFallback={isFallback} />
        <BrandValues />
      </main>
      <Footer />
    </>
  );
}