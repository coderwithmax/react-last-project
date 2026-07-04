import React, { useEffect, useState } from "react";

const FoodCard = () => {
    const [photos,setPhotos] = useState([])
    useEffect(()=>{
        const fetchPhotos = async()=>{
            const res = await fetch("http://localhost:3000/users")
            const data = await res.json()
            setPhotos(data)
        }
        fetchPhotos()
    },[])

  return (
    <div className="min-h-screen bg-slate-100 p-6">
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
    {photos.map((photo) => (
      <div
        key={photo.id}
        className="w-full bg-white rounded-[30px] border-2 border-green-200 shadow-2xl overflow-hidden"
      >
        {/* Image */}
        <img
          src={photo.image}
          alt="Grilled Chicken"
          className="w-full h-72 object-cover"
        />

        {/* Content */}
        <div className="p-7">
          {/* Title */}
          <h2 className="text-5xl font-extrabold text-gray-900 leading-none">
            {photo.username}
          </h2>

          {/* Description */}
          <p className="text-gray-500 text-xl leading-relaxed">
            {photo.description}
          </p>

          {/* Bottom */}
          <div className="flex justify-between items-end mt-10">
            {/* ID */}
            <div className="flex items-center gap-3 bg-green-100 rounded-2xl px-5 py-3">
              <span className="bg-green-600 text-white text-2xl font-bold px-4 py-2 rounded-xl">
                ID
              </span>

              <span className="text-4xl font-bold text-green-900">
                #{photo.id}
              </span>
            </div>

            {/* Icon */}
            <div className="text-green-700 text-6xl">🍴</div>
          </div>
        </div>
      </div>
    ))}
  </div>
</div>
  );
};

export default FoodCard;