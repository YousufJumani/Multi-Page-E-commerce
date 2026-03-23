import { useState } from 'react'
import { HashRouter, Link, Route, Routes } from 'react-router-dom'

const PRODUCTS = [
  { id: 1, name: 'Bag', price: 30 },
  { id: 2, name: 'Shoes', price: 50 },
  { id: 3, name: 'Watch', price: 80 }
]

function HomePage() {
  return <div className="card"><h2>Welcome Store</h2><p>Browse products and add them to cart.</p></div>
}

function ProductsPage({ onAdd }) {
  return (
    <div className="grid">
      {PRODUCTS.map((p) => (
        <div className="card" key={p.id}>
          <h3>{p.name}</h3>
          <p>${p.price}</p>
          <button onClick={() => onAdd(p)}>Add</button>
        </div>
      ))}
    </div>
  )
}

function CartPage({ cart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0)

  return (
    <div className="card">
      <h2>Cart</h2>
      {cart.length === 0 ? <p>No items yet.</p> : cart.map((i) => <p key={i.id}>{i.name} x {i.qty}</p>)}
      <h3>Total: ${total}</h3>
    </div>
  )
}

function CheckoutPage({ form, setForm }) {
  return (
    <form className="card" onSubmit={(e) => e.preventDefault()}>
      <h2>Checkout</h2>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
      />
      <textarea
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))}
      />
      <button>Place Order</button>
    </form>
  )
}

export default function App() {
  const [cart, setCart] = useState([])
  const [form, setForm] = useState({ name: '', address: '' })

  // Keep cart state in App so Products and Cart pages can share it.
  const addToCart = (product) => {
    setCart((c) => {
      const found = c.find((i) => i.id === product.id)
      if (found) return c.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
      return [...c, { ...product, qty: 1 }]
    })
  }

  return (
    <HashRouter>
      <div className="container">
        <h1>Multi-Page E-commerce</h1>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/checkout">Checkout</Link>
        </nav>

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage onAdd={addToCart} />} />
          <Route path="/cart" element={<CartPage cart={cart} />} />
          <Route path="/checkout" element={<CheckoutPage form={form} setForm={setForm} />} />
        </Routes>
      </div>
    </HashRouter>
  )
}
