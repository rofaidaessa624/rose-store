import * as FramerMotion from 'framer-motion'
import { Sparkles, Truck, ShieldCheck, Leaf, Heart, Star } from 'lucide-react'
import './App.css'

const featuredProducts = [
  {
    name: 'Velvet Rose Serum',
    description: 'Hydrating floral serum with vitamin-rich botanicals.',
    price: '$39',
    gradient: 'from-rose-500/80 to-fuchsia-500/80',
  },
  {
    name: 'Midnight Bloom Mist',
    description: 'Refreshing facial mist for a dewy all-day glow.',
    price: '$26',
    gradient: 'from-violet-500/80 to-indigo-500/80',
  },
  {
    name: 'Petal Silk Cream',
    description: 'Ultra-soft moisturizer for visibly smoother skin.',
    price: '$44',
    gradient: 'from-pink-500/80 to-rose-400/80',
  },
]

const perks = [
  { title: 'Fast Delivery', icon: Truck, body: '2-day shipping on all orders over $50.' },
  { title: 'Clean Ingredients', icon: Leaf, body: 'Ethically sourced and dermatologist tested.' },
  { title: 'Secure Checkout', icon: ShieldCheck, body: 'Protected payments and instant order updates.' },
]

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: 'easeOut', delay },
  }),
}

function App() {
  return (
    <div className="app-shell">
      <FramerMotion.motion.div
        className="ambient-glow ambient-glow-one"
        animate={{ y: [0, -20, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <FramerMotion.motion.div
        className="ambient-glow ambient-glow-two"
        animate={{ y: [0, 24, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <main className="container">
        <FramerMotion.motion.section
          className="hero"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          custom={0.1}
        >
          <span className="badge">
            <Sparkles size={16} /> New Season Collection
          </span>
          <h1>Modern beauty essentials, designed to glow.</h1>
          <p>
            Discover the Rose Store lineup with a premium, science-backed skincare routine.
            Every product is crafted for radiant results.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn btn-primary">Shop now</button>
            <button type="button" className="btn btn-ghost">Explore bundles</button>
          </div>
        </FramerMotion.motion.section>

        <FramerMotion.motion.section
          className="products"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {featuredProducts.map((product, index) => (
            <FramerMotion.motion.article
              key={product.name}
              className="product-card"
              custom={0.15 + index * 0.1}
              variants={fadeInUp}
              whileHover={{ y: -8, scale: 1.01 }}
            >
              <div className={`product-accent bg-gradient ${product.gradient}`} />
              <div className="product-content">
                <h2>{product.name}</h2>
                <p>{product.description}</p>
                <div className="product-meta">
                  <span>{product.price}</span>
                  <button type="button">Add to cart</button>
                </div>
              </div>
            </FramerMotion.motion.article>
          ))}
        </FramerMotion.motion.section>

        <FramerMotion.motion.section
          className="perks"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {perks.map((perk, index) => (
            <FramerMotion.motion.article
              key={perk.title}
              className="perk-card"
              custom={0.1 + index * 0.08}
              variants={fadeInUp}
            >
              <perk.icon className="perk-icon" />
              <h3>{perk.title}</h3>
              <p>{perk.body}</p>
            </FramerMotion.motion.article>
          ))}
        </FramerMotion.motion.section>

        <FramerMotion.motion.footer
          className="testimonial"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="stars" aria-label="5 stars">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} size={16} fill="currentColor" />
            ))}
          </div>
          <p>
            “Rose Store completely upgraded my skincare routine — the textures, the scent, and
            results are incredible.”
          </p>
          <span>
            <Heart size={14} /> Loved by 12,000+ customers
          </span>
        </FramerMotion.motion.footer>
      </main>
    </div>
  )
}

export default App
