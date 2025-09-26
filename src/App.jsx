import { Routes, Route, Link, useNavigate, useParams } from 'react-router-dom'
import './App.css'
import { useEffect, useState } from 'react'
import { fetchProducts, fetchProductDetail, createOrder } from './services/api.js'

function Header() {
  return (
    <header className="bg-white/80 backdrop-blur sticky top-0 z-50 shadow-sm">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold text-emerald-600">GroceryHive</Link>
        <nav className="flex gap-4 text-sm font-medium">
          <Link to="/" className="hover:text-emerald-600">Home</Link>
          <Link to="/products" className="hover:text-emerald-600">Products</Link>
          <Link to="/contact" className="hover:text-emerald-600">Contact</Link>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-gray-100 mt-12">
      <div className="mx-auto max-w-7xl px-4 py-8 grid gap-6 md:grid-cols-3">
        <div>
          <div className="text-xl font-semibold text-emerald-700">GroceryHive</div>
          <p className="text-sm text-gray-600 mt-2">Fresh groceries delivered with care.</p>
        </div>
        <div>
          <div className="font-semibold mb-2">Company</div>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>About</li>
            <li>Careers</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <div className="font-semibold mb-2">Support</div>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>Help Center</li>
            <li>Terms</li>
            <li>Privacy</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto max-w-7xl px-4 py-4 text-sm text-gray-500">© {new Date().getFullYear()} GroceryHive. All rights reserved.</div>
      </div>
    </footer>
  )
}

function Layout({ children }) {
  return (
    <div className="min-h-svh flex flex-col bg-white text-gray-800">
      <Header />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}

function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-emerald-50 to-white">
        <div className="mx-auto max-w-7xl px-4 py-16 grid gap-8 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-gray-900">Fresh groceries at your doorstep</h1>
            <p className="mt-4 text-gray-600">Quality produce, fair prices, and same‑day delivery.</p>
            <div className="mt-6 flex gap-3">
              <Link to="/products" className="inline-flex items-center rounded-md bg-emerald-600 px-5 py-3 text-white font-semibold shadow hover:bg-emerald-700">Shop now</Link>
              <a href="#features" className="inline-flex items-center rounded-md px-5 py-3 font-semibold text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-50">Learn more</a>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-video rounded-2xl bg-emerald-100 shadow-inner" />
          </div>
        </div>
      </section>

      {/* 2. Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-2xl font-bold">Why choose GroceryHive?</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Farm-fresh', 'Sourced daily from trusted farms'],
            ['Fast delivery', 'Get it today in select areas'],
            ['Great prices', 'Smart deals every week'],
            ['Quality assured', 'Carefully packed and handled'],
          ].map(([title, desc]) => (
            <div key={title} className="rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow">
              <div className="text-emerald-600 font-semibold">{title}</div>
              <div className="text-sm text-gray-600 mt-2">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Collections */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl font-bold">Popular collections</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {['Fruits', 'Vegetables', 'Dairy', 'Snacks'].map((c) => (
              <Link key={c} to="/products" className="rounded-xl bg-white p-6 shadow hover:shadow-md border border-gray-200">
                <div className="h-28 rounded-lg bg-gradient-to-br from-emerald-100 to-white" />
                <div className="mt-4 font-semibold">{c}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Deal strip */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-xl bg-emerald-600 text-white p-8 shadow flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-lg font-semibold">This week’s fresh picks</div>
          <Link to="/products" className="inline-flex items-center rounded-md bg-white/10 px-4 py-2 ring-1 ring-white/30 hover:bg-white/20">Browse deals</Link>
        </div>
      </section>

      {/* 5. Testimonials */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-2xl font-bold">Happy customers</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[1,2,3].map((i) => (
              <div key={i} className="rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="font-semibold">“Amazing freshness and delivery!”</div>
                <div className="text-sm text-gray-600 mt-2">— Customer {i}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-16 text-center">
          <h2 className="text-3xl font-bold">Save time. Eat better.</h2>
          <p className="mt-3 text-gray-600">Try GroceryHive today and feel the difference.</p>
          <Link to="/products" className="mt-6 inline-flex items-center rounded-md bg-emerald-600 px-6 py-3 text-white font-semibold shadow hover:bg-emerald-700">Start shopping</Link>
        </div>
      </section>

      {/* 7. Newsletter */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="rounded-2xl border border-gray-200 p-8 shadow-sm">
            <div className="font-semibold text-lg">Get fresh deals in your inbox</div>
            <form className="mt-4 flex gap-3 max-w-md">
              <input className="flex-1 rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" placeholder="you@example.com" />
              <button className="rounded-md bg-emerald-600 px-4 py-2 text-white font-semibold hover:bg-emerald-700">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}

function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-2xl font-bold">Contact us</h1>
      <p className="mt-2 text-gray-600">Reach out at support@groceryhive.app</p>
    </div>
  )
}

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/products/:id" element={<ProductDetailsPage />} />
        <Route path="/order/:id" element={<OrderFormPage />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </Layout>
  )
}

export default App

function ProductsPage() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    fetchProducts()
      .then((res) => {
        if (!mounted) return
        setData(Array.isArray(res) ? res : (res?.results || []))
      })
      .catch((e) => setError(e?.message || 'Failed to load products'))
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [])

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-2xl font-bold">Products</h1>
      {loading && <div className="mt-6 text-gray-600">Loading...</div>}
      {error && <div className="mt-6 text-red-600">{error}</div>}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {data.map((p) => (
          <Link key={p.id} to={`/products/${p.id}`} className="rounded-xl border border-gray-200 p-4 shadow-sm hover:shadow">
            <div className="h-36 rounded-lg bg-gray-100" />
            <div className="mt-3 font-semibold">{p.name || p.title || 'Product'}</div>
            <div className="text-sm text-gray-600">${p.price || p.unit_price || '—'}</div>
          </Link>
        ))}
      </div>
    </div>
  )
}

function ProductDetailsPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    fetchProductDetail(id)
      .then((res) => { if (mounted) setProduct(res) })
      .catch((e) => setError(e?.message || 'Failed to load product'))
      .finally(() => setLoading(false))
    return () => { mounted = false }
  }, [id])

  if (loading) return <div className="mx-auto max-w-7xl px-4 py-12">Loading...</div>
  if (error) return <div className="mx-auto max-w-7xl px-4 py-12 text-red-600">{error}</div>
  if (!product) return null

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 grid gap-8 md:grid-cols-2">
      <div className="rounded-2xl bg-gray-100 aspect-square" />
      <div>
        <h1 className="text-3xl font-bold">{product.name || product.title}</h1>
        <div className="mt-2 text-emerald-700 text-xl font-semibold">${product.price || product.unit_price || '—'}</div>
        <p className="mt-4 text-gray-600">{product.description || 'Fresh and delicious.'}</p>
        <button onClick={() => navigate(`/order/${id}`)} className="mt-6 inline-flex items-center rounded-md bg-emerald-600 px-6 py-3 text-white font-semibold shadow hover:bg-emerald-700">Buy</button>
      </div>
    </div>
  )
}

function OrderFormPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const form = new FormData(e.currentTarget)
    const payload = {
      product: id,
      name: form.get('name'),
      address: form.get('address'),
      phone: form.get('phone'),
    }
    try {
      const res = await createOrder(payload)
      navigate('/products')
    } catch (err) {
      setError(err?.response?.data?.detail || err?.message || 'Failed to place order')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <p className="text-gray-600 mt-1">Please provide your details to complete the order.</p>
      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label className="block text-sm font-medium">Full name</label>
          <input name="name" required className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
        </div>
        <div>
          <label className="block text-sm font-medium">Address</label>
          <textarea name="address" required rows={3} className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input name="phone" required pattern="[0-9+\-()\s]{6,}" className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-300" />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button disabled={submitting} className="inline-flex items-center rounded-md bg-emerald-600 px-6 py-3 text-white font-semibold shadow hover:bg-emerald-700 disabled:opacity-60">
          {submitting ? 'Placing order...' : 'Place order'}
        </button>
      </form>
    </div>
  )
}
