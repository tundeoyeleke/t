// src/Player.jsx

import React from "react";

export default function Player({
  name = "Unknown",
  team = "Unknown",
  nationality = "Unknown",
  jerseyNumber = 0,
  age = 0,
  image = "https://via.placeholder.com/300x200?text=Player",
}) {
  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden w-80 m-4">
      <img src={image} alt={name} className="w-full h-48 object-cover" />
      <div className="p-4 space-y-2">
        <h2 className="text-xl font-bold text-gray-800">{name}</h2>
        <p className="text-gray-600">
          Team: <span className="font-medium">{team}</span>
        </p>
        <p className="text-gray-600">
          Nationality: <span className="font-medium">{nationality}</span>
        </p>
        <p className="text-gray-600">
          Jersey #: <span className="font-medium">{jerseyNumber}</span>
        </p>
        <p className="text-gray-600">
          Age: <span className="font-medium">{age}</span>
        </p>
      </div>
    </div>
  );
}
