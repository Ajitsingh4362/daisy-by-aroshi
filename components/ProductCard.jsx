'use client';

import Link from 'next/link';
import { ShoppingBag, Heart } from 'lucide-react';

export default function ProductCard({ p }) {
  function add() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const ex = cart.find(x => x.slug === p.slug);

    if (ex) ex.qty += 1;
    else cart.push({ ...p, qty: 1 });

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new Event('cart-updated'));
    alert('Added to cart');
  }

  return (
    <article className="product-card">
      <Link
        href={`/product/${p.slug}`}
        className="product-img"
        style={{
          height: '270px',
          minHeight: '270px',
          maxHeight: '270px',
          display: 'block',
          overflow: 'hidden'
        }}
      >
        <img
          src={p.images?.[0]}
          alt={p.name}
          style={{
            width: '100%',
            height: '270px',
            objectFit: 'cover',
            objectPosition: 'center',
            padding: 0
          }}
        />

        <span className="discount">
          -{Math.round((1 - p.salePrice / p.price) * 100)}%
        </span>

        {p.bestSeller && <span className="new-tag">Best Seller</span>}
      </Link>

      <div className="product-info">
        <small>{p.category}</small>

        <h3>
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
        </h3>

        <p>{p.description?.slice(0, 72)}...</p>

        <div className="price-row">
          <b>₹{p.salePrice}</b>
          <del>₹{p.price}</del>
        </div>

        <div className="card-actions">
          <button onClick={add}>
            <ShoppingBag size={17} /> Add
          </button>

          <button className="heart">
            <Heart size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}