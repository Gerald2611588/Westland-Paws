import React from 'react';
import { Star, Quote } from 'lucide-react';

interface ReviewCardProps {
  name: string;
  role?: string;
  text: string;
  rating: number;
}

const ReviewCard = ({ name, role, text, rating }: ReviewCardProps) => (
  <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 flex flex-col h-full">
    <div className="flex items-center gap-1 mb-6">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={18} className={i < rating ? "fill-amber-400 text-amber-400" : "text-gray-300"} />
      ))}
    </div>
    <div className="mb-6 flex-grow">
      <Quote size={32} className="text-blue-100 mb-2" />
      <p className="text-gray-700 italic relative z-10 font-medium leading-relaxed">"{text}"</p>
    </div>
    <div className="mt-auto pt-4 border-t border-gray-50">
      <h4 className="font-bold text-gray-900">{name}</h4>
      {role && <span className="text-xs text-primary font-medium uppercase tracking-wide">{role}</span>}
    </div>
  </div>
);

const Reviews = () => {
  const reviews: ReviewCardProps[] = [
    {
      name: "Boba Boba",
      role: "Local Guide",
      rating: 5,
      text: "Amazing doctor and staff… very kind and quick service… even gave me deworming for free. Highly recommended for anyone in Westlands."
    },
    {
      name: "Kalpeshkumar Patel",
      rating: 5,
      text: "The best veterinary for all pets. I have been with them for the past 15 years. Consistent, quality care every single time."
    },
    {
      name: "Wendy Creative",
      rating: 5,
      text: "My cat Pretty is fully recovered… thank you for the good work… God bless your team! Saved my cat from poor home treatment."
    },
    {
      name: "Sarah M.",
      rating: 5,
      text: "Professional and empathetic. They handled our dog's surgery with such care. The recovery monitoring was excellent."
    },
    {
      name: "John Kamau",
      rating: 4,
      text: "Great location and very convenient hours. The vet explains everything clearly before starting treatment."
    },
    {
      name: "Anita Raj",
      rating: 5,
      text: "I found a stray kitten and brought her here. They were so supportive and gave me a discount on her initial vaccines. Truly kind people."
    }
  ];

  return (
    <div className="bg-white min-h-screen">
       <div className="bg-secondary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Customer Reviews</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            See what our community has to say about their experience with Westlands Paws.
          </p>
          <div className="mt-8 inline-flex items-center bg-white/10 px-4 py-2 rounded-full">
            <span className="text-2xl font-bold text-amber-400 mr-2">4.6</span>
            <div className="flex gap-1 mr-2">
               {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={i < 4 ? "fill-amber-400 text-amber-400" : (i === 4 ? "fill-amber-400 text-amber-400 opacity-60" : "text-gray-400")} />
               ))}
            </div>
            <span className="text-sm text-gray-200">based on 65 Google Reviews</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <ReviewCard 
              key={index} 
              name={review.name}
              role={review.role}
              text={review.text}
              rating={review.rating}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Reviews;