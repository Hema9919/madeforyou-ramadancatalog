import { Helmet } from 'react-helmet-async'
import { CATEGORIES, PRODUCTS } from '../data/products'
import { SITE } from '../data/site'
import Hero from '../components/Hero'
import Announcement from '../components/Announcement'
import CategoryNav from '../components/CategoryNav'
import ProductCarousel from '../components/ProductCarousel'
import CustomRequest from '../components/CustomRequest'
import Features from '../components/Features'
import Reviews from '../components/Reviews'
import ReviewVideos from "../components/ReviewVideos";
import KeychainOffer from '../components/KeychainOffer'
export default function Home() {
  return (
    <>
      <Helmet>
        <title>Made For You – كتالوج رمضان</title>
        <meta name="description" content={`فوانيس ومباخر وتقويمات وميداليات رمضان مخصصة بالاسم والصورة. ${SITE.slogan}`} />
      </Helmet>
      <Hero />
      {/* <Announcement /> */}
      <CategoryNav />
      {CATEGORIES.map((c) => (
        <ProductCarousel key={c.id} category={c} products={PRODUCTS.filter((p) => p.category === c.id)} />
      ))}
            <KeychainOffer />

      <CustomRequest />
      <Features />
      <Reviews />
      <ReviewVideos />
    </>
  )
}
