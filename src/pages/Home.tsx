import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { Layout } from '@/components/layout/Layout';
import { ArrowRight, Star, Clock, MapPin } from 'lucide-react';

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop"
            alt="Restaurant Interior"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-700">
            Taste the Extraordinary
          </h1>
          <p className="text-xl md:text-2xl mb-8 font-light text-stone-200 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-150">
            Modern culinary artistry meets timeless hospitality in the heart of the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            <Link to="/menu">
              <Button size="lg" className="w-full sm:w-auto">
                View Menu
              </Button>
            </Link>
            <Link to="/book">
              <Button variant="outline" size="lg" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-stone-900">
                Book a Table
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
            <div className="flex flex-col items-center p-6">
              <div className="bg-stone-100 p-4 rounded-full mb-6">
                <Star className="w-8 h-8 text-stone-900" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Michelin Rated</h3>
              <p className="text-stone-600">
                Recognized for our commitment to excellence and innovative flavor combinations.
              </p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="bg-stone-100 p-4 rounded-full mb-6">
                <Clock className="w-8 h-8 text-stone-900" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Open Late</h3>
              <p className="text-stone-600">
                Serving dinner and cocktails until 11pm on weekends for your late-night cravings.
              </p>
            </div>
            <div className="flex flex-col items-center p-6">
              <div className="bg-stone-100 p-4 rounded-full mb-6">
                <MapPin className="w-8 h-8 text-stone-900" />
              </div>
              <h3 className="text-xl font-serif font-bold mb-3">Central Location</h3>
              <p className="text-stone-600">
                Conveniently located in the downtown district with valet parking available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-20 bg-stone-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-stone-900">
                Crafted with Passion
              </h2>
              <p className="text-lg text-stone-600 leading-relaxed">
                Our chefs source the finest local ingredients to create dishes that are both
                visually stunning and incredibly delicious. Every plate tells a story of
                tradition, innovation, and love for food.
              </p>
              <Link to="/about" className="inline-flex items-center text-stone-900 font-medium hover:underline">
                Learn more about our story <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop"
                alt="Plated Dish"
                className="rounded-lg shadow-md w-full h-64 object-cover transform translate-y-8"
              />
              <img
                src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000&auto=format&fit=crop"
                alt="Fresh Salad"
                className="rounded-lg shadow-md w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
