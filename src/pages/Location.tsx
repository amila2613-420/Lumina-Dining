import { Layout } from '@/components/layout/Layout';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Location() {
  return (
    <Layout>
      <div className="bg-stone-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Visit Us</h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto px-4">
          We look forward to welcoming you.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Info Section */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-stone-900">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-stone-100 p-3 rounded-full">
                    <MapPin className="w-6 h-6 text-stone-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Address</h3>
                    <p className="text-stone-600">123 Culinary Avenue<br />San Francisco, CA 94103</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-stone-100 p-3 rounded-full">
                    <Phone className="w-6 h-6 text-stone-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Phone</h3>
                    <p className="text-stone-600">(555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-stone-100 p-3 rounded-full">
                    <Mail className="w-6 h-6 text-stone-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Email</h3>
                    <p className="text-stone-600">hello@luminadining.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif font-bold mb-6 text-stone-900">Opening Hours</h2>
              <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100">
                <ul className="space-y-4">
                  <li className="flex justify-between items-center border-b border-stone-200 pb-2">
                    <span className="font-medium text-stone-900">Monday - Thursday</span>
                    <span className="text-stone-600">5:00 PM - 10:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center border-b border-stone-200 pb-2">
                    <span className="font-medium text-stone-900">Friday - Saturday</span>
                    <span className="text-stone-600">5:00 PM - 11:00 PM</span>
                  </li>
                  <li className="flex justify-between items-center">
                    <span className="font-medium text-stone-900">Sunday</span>
                    <span className="text-stone-600">4:00 PM - 9:00 PM</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="h-[500px] rounded-2xl overflow-hidden shadow-md border border-stone-200">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.097741366533!2d-122.41941548468203!3d37.77492977975903!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter+HQ!5e0!3m2!1sen!2sus!4v1532980556845"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
            ></iframe>
          </div>
        </div>
      </div>
    </Layout>
  );
}
