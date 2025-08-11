"use client";
import React, { useState } from "react";
import { Card, CardContent } from "./card";
import Image from "next/image";
import { CarIcon, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge"; // Make sure Badge is imported here
import { useRouter } from "next/navigation";

const CarCard = ({ car }) => {
  const [isSaved, setSaved] = useState(car.wishlisted);

  const router =useRouter();
  const handleToggleSave = async (e) => {
    e.stopPropagation(); // Prevents bubbling if needed
    setSaved(!isSaved);

    // Optional: Add API call or toast here
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition group py-1">
      <div className="relative h-48 w-full">
        {car.images && car.images.length > 0 ? (
          <div className="relative w-full h-full">
            <Image
              src={car.images[0]}
              alt={`${car.make} ${car.model}`}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
        ) : (
          <div className="flex items-center justify-center h-full bg-gray-100 text-gray-500">
            <CarIcon className="h-12 w-12 text-gray-400" />
          </div>
        )}

        <Button
          variant="ghost"
          size="icon"
          onClick={handleToggleSave}
          className={`absolute top-2 right-2 bg-white/90 rounded-full p-1.5 ${
            isSaved
              ? "text-red-500 hover:bg-red-100"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          <Heart className={isSaved ? "fill-current" : ""} size={20} />
        </Button>
      </div>

      <CardContent className="p-4">
        <div className="flex flex-col mb-3">
          <h3 className="text-lg font-bold line-clamp-1">
            {car.make} {car.model}
          </h3>
          <span className="text-xl font-bold text-black-500">
            ${car.price.toLocaleString()}
          </span>
        </div>

        <div className="text-gray-600 mb-2 flex items-center">
          <span>{car.year}</span>
          <span className="mx-2">•</span>
          <span>{car.transmission}</span>
          <span className="mx-2">•</span>
          <span>{car.fuelType}</span>
        </div>

        {/* Badges: BodyType, Mileage, Color */}
        <div className="flex flex-wrap gap-2 mb-4 mt-2">
          {car.bodyType && (
            <Badge variant="outline" className="bg-gray-50 text-sm text-gray-650">
              {car.bodyType}
            </Badge>
          )}
          {car.mileage !== undefined && (
            <Badge variant="outline" className="bg-gray-50 text-sm text-gray-650">
              {car.mileage.toLocaleString()} miles
            </Badge>
          )}
          {car.color && (
            <Badge variant="outline" className="bg-gray-50 text-sm text-gray-650">
              {car.color}
            </Badge>
          )}
        </div>

        <div className="flex justify-between mt-5">
          <Button
            className="flex-1 hover:bg-grey-200 "
            onClick={() => {
              router.push(`/cars/${car.id}`);
            }}
          >
            View Car
          </Button>
          </div>

      </CardContent>
    </Card>
  );
};

export default CarCard;
