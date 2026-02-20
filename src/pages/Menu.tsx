import { Layout } from '@/components/layout/Layout';
import { useState } from 'react';
import { cn } from '@/lib/utils';

const categories = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

const menuItems = [
  {
    id: 1,
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls infused with black truffle, served with garlic aioli.',
    price: 14,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Burrata & Heirloom Tomato',
    description: 'Fresh burrata, basil pesto, balsamic glaze, and toasted pine nuts.',
    price: 18,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1560155016-bd4879ae8f21?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops, cauliflower purée, crispy pancetta, and lemon butter.',
    price: 22,
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Wagyu Beef Burger',
    description: 'Brioche bun, aged cheddar, caramelized onions, truffle mayo, fries.',
    price: 26,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Wild Mushroom Risotto',
    description: 'Arborio rice, porcini mushrooms, parmesan crisp, truffle oil.',
    price: 24,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Grilled Salmon',
    description: 'Atlantic salmon, quinoa salad, asparagus, lemon dill sauce.',
    price: 28,
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1485921325833-c519f76c4927?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 7,
    name: 'Dark Chocolate Fondant',
    description: 'Molten center, vanilla bean ice cream, raspberry coulis.',
    price: 12,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1511911063855-2bf39afa5b2e?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 8,
    name: 'Lemon Tart',
    description: 'Zesty lemon curd, buttery pastry, italian meringue.',
    price: 10,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 9,
    name: 'Artisan Cocktails',
    description: 'Ask your server for our seasonal selection of handcrafted cocktails.',
    price: 16,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=800&auto=format&fit=crop',
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === activeCategory);

  return (
    <Layout>
      <div className="bg-stone-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Our Menu</h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto px-4">
          A culinary journey through seasonal flavors and expert craftsmanship.
        </p>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                'px-6 py-2 rounded-full text-sm font-medium transition-all',
                activeCategory === category
                  ? 'bg-stone-900 text-white shadow-md'
                  : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-stone-100">
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-serif font-bold text-stone-900">{item.name}</h3>
                  <span className="text-lg font-semibold text-stone-900">${item.price}</span>
                </div>
                <p className="text-stone-600 text-sm leading-relaxed mb-4">
                  {item.description}
                </p>
                <span className="inline-block px-3 py-1 bg-stone-100 text-stone-500 text-xs rounded-full uppercase tracking-wider font-semibold">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
