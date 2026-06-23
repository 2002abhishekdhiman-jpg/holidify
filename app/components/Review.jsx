import React from "react";

const reviews = [
  {
    initials: "CD",
    name: "Chisti Das",
    city: "Bhubaneswar",
    time: "2 days ago",
    trip: "Trip to Bhutan",
    review:
      "The guide (Tenzin) and driver (Karma) who assisted us were great. There were few issues which the agency did try to sort. We had a...",
    images: [
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=400",
    ],
  },
  {
    initials: "MB",
    name: "Manoj Banerjee",
    city: "Pune",
    time: "3 days ago",
    trip: "Trip to Spiti Valley",
    review:
      "We had a wonderful Spiti Valley trip. Everything was well-organized, from hotels and transportation.",
    images: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400",
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400",
    ],
  },
  {
    initials: "HK",
    name: "Hari Krishan",
    city: "Jaipur",
    time: "3 days ago",
    trip: "Trip to Sikkim",
    review:
      "Everything from pickup from NJP station by the driver till the drop at airport was excellent.",
    images: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=400",
    ],
  },
  {
    initials: "R",
    name: "RAMAKANTH",
    city: "Hyderabad",
    time: "4 days ago",
    trip: "Trip to Bhutan",
    review:
      "Right from receiving from Bagdogra airport we felt that we were properly taken care of. Hassle free immigration.",
    images: [
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=400",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d880?w=400",
    ],
  },
];

const StarRating = () => (
  <div className="flex gap-1 text-yellow-400 text-xl">
    ★★★★★
  </div>
);

const ReviewCard = ({ review }) => (
  <div className="bg-white border rounded-3xl p-5 shadow-sm">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center font-semibold text-gray-700">
        {review.initials}
      </div>

      <div>
        <h4 className="font-semibold text-lg">
          {review.name}
          <span className="text-gray-500 font-normal ml-2">
            • {review.city}
          </span>
        </h4>
      </div>
    </div>

    <div className="flex items-center justify-between mb-3">
      <StarRating />
      <span className="text-gray-500 text-sm">{review.time}</span>
    </div>

    <p className="text-gray-500 mb-2">{review.trip}</p>

    <p className="text-gray-800 leading-relaxed">
      👍 {review.review}
      <span className="text-blue-600 font-medium cursor-pointer">
        {" "}
        (Read More)
      </span>
    </p>

    <div className="flex gap-3 mt-4">
      {review.images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt=""
          className="w-40 h-24 object-cover rounded-2xl"
        />
      ))}
    </div>
  </div>
);

export default function Review() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[380px_1fr] gap-8">
          {/* Left Side */}
          <div className="flex flex-col justify-center">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              Why Travelers Love Holidify
            </h2>

            <p className="text-2xl text-gray-700 mb-10">
              1,00,000+ travellers have booked their trips with our verified
              partner agents
            </p>

            <div className="flex items-center gap-4 mb-4">
              <span className="text-4xl font-bold">4.5</span>
              <div className="text-yellow-400 text-3xl">★★★★★</div>
            </div>

            <p className="text-gray-500 text-xl mb-8">
              21,408 Ratings & Reviews
            </p>

            <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-8 py-4 rounded-2xl w-fit transition">
              View All Reviews
            </button>
          </div>

          {/* Right Side */}
          <div className="grid md:grid-cols-2 gap-6">
            {reviews.map((review, index) => (
              <ReviewCard key={index} review={review} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}