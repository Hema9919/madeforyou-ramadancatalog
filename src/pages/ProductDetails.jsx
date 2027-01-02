import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowRight, Printer, ShoppingBag, Truck } from "lucide-react";
import {
  CATEGORIES,
  CUSTOM_NOTE,
  PRODUCTS,
  formatSize,
} from "../data/products";
import toast from "react-hot-toast";
import { questionMessage, whatsappLink } from "../utils/whatsapp";
import { addToCart, openCart } from "../utils/cart";
import QuantityStepper from "../components/QuantityStepper";
import { WhatsAppIcon } from "../components/Icons";
import ProductImage from "../components/ProductImage";
import Price from "../components/Price";
import { priceOptions } from "../utils/price";
import NotFound from "./NotFound";

function Details({ product }) {
  const [image, setImage] = useState(product.images[0]);
  const [choice, setChoice] = useState(0);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const options = priceOptions(product.price);
  const category = CATEGORIES.find((c) => c.id === product.category);

  const add = () => {
    addToCart(product.id, options[choice]?.label ?? "", qty);
    setQty(1);
    setAdded(true);
    toast.success("اتضاف للسلة");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <Helmet>
        <title>{`${product.name} – Made For You`}</title>
        <meta
          name="description"
          content={`${product.name} من Made For You. ${CUSTOM_NOTE}.`}
        />
      </Helmet>
      <Link
        to={`/#${category.id}`}
        className="inline-flex items-center gap-2 text-sm font-bold hover:text-orange"
      >
        <ArrowRight className="size-4" aria-hidden="true" /> رجوع إلى{" "}
        {category.title}
      </Link>
      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <div>
          <motion.div
            key={image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <ProductImage
              src={image}
              category={product.category}
              alt={product.name}
              className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-2xl bg-cream object-cover"
            />
          </motion.div>
          {product.images.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-3">
              {product.images.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setImage(src)}
                  aria-label={`صورة ${i + 1}`}
                  aria-pressed={image === src}
                  className={`w-20 overflow-hidden rounded-xl border-2 ${image === src ? "border-orange" : "border-transparent"}`}
                >
                  <ProductImage
                    src={src}
                    category={product.category}
                    alt=""
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <h1 className="font-display text-3xl font-bold sm:text-4xl">
            {product.name}
          </h1>
          <div className="mt-4">
            <Price price={product.price} large />
          </div>
          {options.length > 1 && (
            <fieldset className="mt-5">
              <legend className="font-extrabold">اختار النوع</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {options.map(({ label }, i) => (
                  <label
                    key={label}
                    className="cursor-pointer rounded-xl border-2 border-cream bg-white p-3 text-center text-sm font-bold transition has-checked:border-orange has-checked:bg-cream/60 has-focus-visible:outline-3 has-focus-visible:outline-orange"
                  >
                    <input
                      type="radio"
                      name="option"
                      className="sr-only"
                      checked={choice === i}
                      onChange={() => setChoice(i)}
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <dl className="mt-6 divide-y divide-cream rounded-2xl border border-cream bg-white px-4">
            {[
              ["الخامة", product.material ?? "اسألنا على واتساب"],
              ["المقاس", formatSize(product.size)],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-3">
                <dt className="font-bold">{label}</dt>
                <dd className="text-end text-navy/70">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 flex items-center gap-3 rounded-2xl bg-cream/60 p-4 font-bold">
            <Printer 
              className="size-5 shrink-0 text-orange"
              aria-hidden="true"
            />{" "}
            {CUSTOM_NOTE}
          </p>
          <p className="mt-5 flex items-center gap-3 rounded-2xl bg-cream/60 p-4 font-bold">
            <Truck className="size-5 shrink-0 text-orange" aria-hidden="true" />{" "}
            توصيل لكل محافظات مصر
          </p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="font-extrabold">الكمية</span>
            <QuantityStepper value={qty} onChange={setQty} label="الكمية" />
          </div>
          <button
            type="button"
            onClick={add}
            className="mt-4 flex w-full items-center justify-center gap-3 rounded-full bg-navy py-4 text-lg font-bold text-cream transition hover:-translate-y-0.5 hover:bg-orange hover:text-white"
          >
            <ShoppingBag className="size-6" aria-hidden="true" /> أضف للسلة
          </button>
          {added && (
            <button
              type="button"
              onClick={openCart}
              className="mt-3 w-full rounded-full border-2 border-navy py-3 font-bold transition hover:bg-cream"
            >
              شوف السلة وأكمل الأوردر
            </button>
          )}
          <a
            href={whatsappLink(questionMessage(product))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
          >
            <WhatsAppIcon className="size-4" /> عندك سؤال عن المنتج؟ اسألنا
          </a>
        </div>
      </div>
    </div>
  );
}

export default function ProductDetails() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);
  // key بيصفّر الصورة المختارة لما المنتج يتغير
  return product ? <Details key={id} product={product} /> : <NotFound />;
}
