import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/Button';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { CheckCircle2, Calendar, Users, Clock } from 'lucide-react';

type FormData = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  requests: string;
};

export default function Book() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log(data);
    setIsLoading(false);
    setIsSubmitted(true);
    reset();
  };

  if (isSubmitted) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center bg-stone-50 px-4">
          <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-stone-100 text-center max-w-md w-full animate-in zoom-in-95 duration-300">
            <div className="bg-green-100 p-4 rounded-full inline-flex mb-6">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-serif font-bold mb-4 text-stone-900">Reservation Confirmed!</h2>
            <p className="text-stone-600 mb-8">
              Thank you for booking with us. We have sent a confirmation email with your reservation details.
            </p>
            <Button onClick={() => setIsSubmitted(false)} className="w-full">
              Make Another Reservation
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="bg-stone-900 text-white py-20 text-center">
        <h1 className="text-5xl font-serif font-bold mb-4">Book a Table</h1>
        <p className="text-xl text-stone-300 max-w-2xl mx-auto px-4">
          Reserve your spot for an unforgettable dining experience.
        </p>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-stone-100 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {/* Sidebar Info */}
            <div className="bg-stone-50 p-8 border-r border-stone-100 hidden md:block">
              <h3 className="font-serif font-bold text-xl mb-6">Reservation Policy</h3>
              <ul className="space-y-4 text-sm text-stone-600">
                <li>• Reservations are held for 15 minutes.</li>
                <li>• For parties larger than 8, please contact us directly.</li>
                <li>• Dress code is smart casual.</li>
                <li>• Please notify us of any allergies.</li>
              </ul>
            </div>

            {/* Form */}
            <div className="col-span-2 p-8 md:p-10">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Full Name</label>
                    <input
                      {...register('name', { required: 'Name is required' })}
                      className="w-full px-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                      placeholder="John Doe"
                    />
                    {errors.name && <span className="text-red-500 text-xs">{errors.name.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Email</label>
                    <input
                      {...register('email', { 
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address"
                        }
                      })}
                      className="w-full px-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                    {errors.email && <span className="text-red-500 text-xs">{errors.email.message}</span>}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Phone Number</label>
                    <input
                      {...register('phone', { required: 'Phone is required' })}
                      className="w-full px-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                      placeholder="(555) 123-4567"
                    />
                    {errors.phone && <span className="text-red-500 text-xs">{errors.phone.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Number of Guests</label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-4 h-4" />
                      <select
                        {...register('guests', { required: true })}
                        className="w-full pl-10 pr-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent appearance-none bg-white"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                          <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-4 h-4" />
                      <input
                        type="date"
                        {...register('date', { required: 'Date is required' })}
                        className="w-full pl-10 pr-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>
                    {errors.date && <span className="text-red-500 text-xs">{errors.date.message}</span>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-stone-700">Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-stone-400 w-4 h-4" />
                      <select
                        {...register('time', { required: 'Time is required' })}
                        className="w-full pl-10 pr-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent appearance-none bg-white"
                      >
                        <option value="">Select time</option>
                        <option value="17:00">5:00 PM</option>
                        <option value="17:30">5:30 PM</option>
                        <option value="18:00">6:00 PM</option>
                        <option value="18:30">6:30 PM</option>
                        <option value="19:00">7:00 PM</option>
                        <option value="19:30">7:30 PM</option>
                        <option value="20:00">8:00 PM</option>
                        <option value="20:30">8:30 PM</option>
                        <option value="21:00">9:00 PM</option>
                      </select>
                    </div>
                    {errors.time && <span className="text-red-500 text-xs">{errors.time.message}</span>}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-stone-700">Special Requests (Optional)</label>
                  <textarea
                    {...register('requests')}
                    rows={3}
                    className="w-full px-4 py-2 rounded-md border border-stone-300 focus:outline-none focus:ring-2 focus:ring-stone-500 focus:border-transparent"
                    placeholder="Allergies, special occasions, seating preference..."
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
                  Confirm Reservation
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
