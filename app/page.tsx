export default function Home() {
  const products = [
    {
      id: 1,
      name: "Classic Biker Jacket",
      price: "$399",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      description: "Timeless black leather with asymmetric zip"
    },
    {
      id: 2,
      name: "Vintage Brown Bomber",
      price: "$449",
      image: "https://images.unsplash.com/photo-1520975867597-0af37a22e31e?w=800&q=80",
      description: "Distressed brown leather with ribbed collar"
    },
    {
      id: 3,
      name: "Modern Slim Fit",
      price: "$429",
      image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      description: "Sleek design with premium Italian leather"
    },
    {
      id: 4,
      name: "Racer Jacket",
      price: "$479",
      image: "https://images.unsplash.com/photo-1520975954732-35dd22299614?w=800&q=80",
      description: "Racing-inspired with quilted shoulders"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold text-gray-900">LUXE LEATHER</div>
            <div className="hidden md:flex space-x-8">
              <a href="#shop" className="text-gray-700 hover:text-gray-900 transition">Shop</a>
              <a href="#about" className="text-gray-700 hover:text-gray-900 transition">About</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-900 transition">Contact</a>
            </div>
            <button className="bg-gray-900 text-white px-6 py-2 rounded-full hover:bg-gray-800 transition">
              Cart (0)
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1520975954732-35dd22299614?w=1600&q=80"
            alt="Leather jacket hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Premium Leather Jackets
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto font-light">
            Handcrafted excellence. Timeless style. Built to last a lifetime.
          </p>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition transform hover:scale-105">
            Shop Collection
          </button>
        </div>
      </section>

      {/* Featured Products */}
      <section id="shop" className="max-w-7xl mx-auto px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Collection</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Each piece is crafted from premium full-grain leather, designed for those who demand the best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-[3/4] bg-gray-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-2 text-sm">{product.description}</p>
              <p className="text-2xl font-bold text-gray-900">{product.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">100% genuine leather sourced from the finest tanneries</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Lifetime Warranty</h3>
              <p className="text-gray-600">We stand behind our craftsmanship with a lifetime guarantee</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">Complimentary shipping on all orders worldwide</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551028719-00167b16eac5?w=1600&q=80"
            alt="Leather craftsmanship"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience True Craftsmanship</h2>
          <p className="text-xl mb-8">
            Join thousands of satisfied customers who trust us for their leather jacket needs.
          </p>
          <button className="bg-white text-gray-900 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition">
            View All Products
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4">LUXE LEATHER</h4>
              <p className="text-gray-400">Premium leather jackets crafted for the modern individual.</p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Shop</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Men's Jackets</a></li>
                <li><a href="#" className="hover:text-white transition">Women's Jackets</a></li>
                <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
                <li><a href="#" className="hover:text-white transition">Sale</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Support</h5>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition">Sizing Guide</a></li>
                <li><a href="#" className="hover:text-white transition">Care Instructions</a></li>
                <li><a href="#" className="hover:text-white transition">Returns</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Newsletter</h5>
              <p className="text-gray-400 mb-4">Subscribe for exclusive offers</p>
              <input 
                type="email" 
                placeholder="Your email" 
                className="w-full px-4 py-2 rounded-full text-gray-900 mb-2"
              />
              <button className="w-full bg-white text-gray-900 px-4 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
                Subscribe
              </button>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Luxe Leather. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
