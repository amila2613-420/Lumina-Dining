import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, UtensilsCrossed } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4 text-stone-50">
              <UtensilsCrossed size={24} />
              <span className="font-serif text-xl font-bold">Lumina</span>
            </Link>
            <p className="text-sm leading-relaxed mb-4">
              Experience modern dining with a focus on seasonal ingredients and exceptional service.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-stone-50 transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-stone-50 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-stone-50 transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-stone-50 font-serif font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-stone-50 transition-colors">Home</Link></li>
              <li><Link to="/menu" className="hover:text-stone-50 transition-colors">Menu</Link></li>
              <li><Link to="/reviews" className="hover:text-stone-50 transition-colors">Reviews</Link></li>
              <li><Link to="/book" className="hover:text-stone-50 transition-colors">Reservations</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-stone-50 font-serif font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>123 Culinary Avenue</li>
              <li>San Francisco, CA 94103</li>
              <li>(555) 123-4567</li>
              <li>hello@luminadining.com</li>
            </ul>
          </div>

          <div>
            <h3 className="text-stone-50 font-serif font-semibold mb-4">Hours</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex justify-between"><span>Mon-Thu</span> <span>5pm - 10pm</span></li>
              <li className="flex justify-between"><span>Fri-Sat</span> <span>5pm - 11pm</span></li>
              <li className="flex justify-between"><span>Sun</span> <span>4pm - 9pm</span></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-stone-800 pt-8 text-center text-xs">
          <p>&copy; {new Date().getFullYear()} Lumina Dining. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
