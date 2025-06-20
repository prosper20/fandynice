import React from 'react';
import Link from "next/link";
import { IoStar, IoStarHalf } from "react-icons/io5";

// Define a type for testimonials
type Testimonial = {
    id: number;
    text: string;
    name: string;
    title: string;
    img: string;
    rating: number;
};

const Testimonials: React.FC = () => {
    const testimonials: Testimonial[] = [
        {
            id: 1,
            text: "We were new to smart home tech. The Fandynice team was very patient and explained everything clearly. Highly recommended!",
            name: "Chinedu Okafor",
            title: "Lekki Homeowners",
            img: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGFmcmljYW4lMjBtYW58ZW58MHx8MHx8fDA%3D",
            rating: 5
        },
        {
            id: 2,
            text: "After Fandynice installed our smart surveillance, an attempted burglary was caught and stopped — money well spent!",
            name: "Ibrahim Yusuf",
            title: "Homeowner, Kaduna",
            img: "https://images.unsplash.com/photo-1739566583814-fcead808e96f?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1yZWxhdGVkfDE1fHx8ZW58MHx8fHx8",
            rating: 5
        },
        {
            id: 3,
            text: "Their advice helped us pick the right IoT devices for our office — great value, and everything works perfectly two years on.",
            name: "Temi Ajayi",
            title: "Small Business Owner, Ibadan",
            img: "https://plus.unsplash.com/premium_photo-1701816072163-96fa1145bc7d?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            rating: 4
        },
    ];

    const renderStars = (rating: number) => {
        const stars = [];
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 !== 0;

        for (let i = 0; i < fullStars; i++) {
            stars.push(<IoStar key={`full-${i}`} className="text-yellow-400" />);
        }

        if (hasHalfStar) {
            stars.push(<IoStarHalf key="half" className="text-yellow-400" />);
        }

        return stars;
    };

    return (
        <section className="py-16 md:py-24 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
                        Client Experiences
                    </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Trusted by Nigerian Homes & Businesses
                    </h2>
                    <p className="text-gray-600">
                        See how Fandynice’s smart solutions are improving lives across Nigeria.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                        >
                            <div className="flex mb-4">
                                {renderStars(testimonial.rating)}
                            </div>
                            <blockquote className="text-gray-700 mb-6 italic">
                                “{testimonial.text}”
                            </blockquote>
                            <div className="flex items-center">
                                <img
                                    src={testimonial.img}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover"
                                    width={48}
                                    height={48}
                                />
                                <div className="ml-4">
                                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                                    <p className="text-sm text-gray-600">{testimonial.title}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/testimonials"
                        className="inline-flex items-center px-6 py-3 border border-blue-600 text-blue-600 rounded-full font-medium hover:bg-blue-50 transition-colors"
                    >
                        Read More Success Stories
                        <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;

