import { Layout } from '@/components/layout/Layout';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sarah Johnson',
    rating: 5,
    text: "The best dining experience I've had in years. The truffle arancini was to die for, and the service was impeccable.",
    date: '2 days ago',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: "A hidden gem! The atmosphere is perfect for a romantic date night. Highly recommend the Wagyu burger.",
    date: '1 week ago',
  },
  {
    id: 3,
    name: 'Emily Davis',
    rating: 4,
    text: "Lovely ambiance and great cocktails. The risotto was slightly salty for my taste, but everything else was perfect.",
    date: '2 weeks ago',
  },
  {
    id: 4,
    name: 'James Wilson',
    rating: 5,
    text: "Incredible food and even better staff. They accommodated my dietary restrictions with ease. Will be back!",
    date: '3 weeks ago',
  },
  {
    id: 5,
    name: 'Jessica Brown',
    rating: 5,
    text: "Stunning presentation and bold flavors. The dessert menu is a must-try. The lemon tart is divine.",
    date: '1 month ago',
  },
  {
    id: 6,
    name: 'David Miller',
    rating: 4,
    text: "Great spot for dinner with friends. It gets a bit loud on weekends, but the energy is fantastic.",
    date: '1 month ago',
  },
];

export default function Reviews() {
  return (
    <Layout>
      <div className="bg-stone-100 py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4 text-stone-900">Guest Reviews</h1>
        <p className="text-xl text-stone-600 max-w-2xl mx-auto px-4">
          See what our guests are saying about their dining experience.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-2xl shadow-sm border border-stone-100 flex flex-col h-full">
              <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < review.rating ? "currentColor" : "none"}
                    className={i < review.rating ? "text-yellow-500" : "text-stone-300"}
                  />
                ))}
              </div>
              <div className="mb-6 flex-grow">
                <Quote className="text-stone-200 w-8 h-8 mb-2" />
                <p className="text-stone-700 italic leading-relaxed">"{review.text}"</p>
              </div>
              <div className="mt-auto pt-4 border-t border-stone-100 flex justify-between items-center">
                <span className="font-serif font-bold text-stone-900">{review.name}</span>
                <span className="text-xs text-stone-400">{review.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
