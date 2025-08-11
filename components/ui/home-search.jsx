"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Camera, Upload } from "lucide-react";
import { Button } from "./button";
import { useDropzone } from "react-dropzone";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const HomeSearch = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [searchImage, setSearchImage] = useState(null);
  const [imagePreview, setImagePreview] = useState("");
  const [isImageSearchActive, setIsImageSearchActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false); // ✅ fixed

  const handleTextSubmit = (e) => {
    e.preventDefault();
   if(!searchTerm.trim()){
    toast.error("enter the search");
    return;
   }
   router.push(`/cars?search=${encodeURIComponent(searchTerm)}`);
  };


  const handleImageSearch = async(e) => {
    e.preventDefault();
    if (!searchImage) {
      toast.error("upload image first")
    
  return;
  }
    // Image upload or AI search logic here
  };

  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size must be less than 5MB");
        return;
      }

      setIsUploading(true);
      setSearchImage(file);

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setIsUploading(false);
        toast.success("Image uploaded successfully");
      };
      reader.onerror = () => {
        setIsUploading(false);
        toast.error("Failed to read the image");
      };
      reader.readAsDataURL(file);
    }
  };

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    accept: {
      "image/*": [".jpeg", ".jpg", ".png"],
    },
    maxFiles: 1,
  });

  return (
    <div>
      <form onSubmit={handleTextSubmit}>
        <div className="relative flex items-center">
          <Input
            placeholder="Enter make, model, or use AI image search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-12 py-6 w-full rounded-full border-gray-300 bg-white/95 backdrop-blur-sm"
          />

          {/* Image Search Toggle Button */}
          <div className="absolute right-[100px]">
            <Camera
              size={35}
              onClick={() => setIsImageSearchActive(!isImageSearchActive)}
              className="cursor-pointer rounded-xl p-1.5"
              style={{
                background: isImageSearchActive ? "black" : "",
                color: isImageSearchActive ? "white" : "",
              }}
            />
          </div>

          <Button type="submit" className="absolute right-2 rounded-full">
            Search
          </Button>
        </div>
      </form>

      {/* Image Upload Section */}
      {isImageSearchActive && (
        <div className="mt-4">
          <form onSubmit={handleImageSearch}>
            <div className="border-2 border-dashed border-gray-300 rounded-3xl p-6 text-center">
              {imagePreview ? (
                <div className="relative w-64 h-40 mx-auto">
                  <img
                    src={imagePreview}
                    alt="car preview"
                    className="h-40 w-full object-contain mb-4 border rounded-md"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSearchImage(null);
                      setImagePreview("");
                      toast.info("Image removed");
                    }}
                  >
                    Remove Image
                  </Button>
                </div>
              ) : (
                <div
                  {...getRootProps()}
                  className="border border-dashed border-gray-400 p-6 rounded-md text-center text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  <input {...getInputProps()} />
                  <Upload className="h-12 w-12 text-gray-400 mb-2 mx-auto" />
                  <p>
                    {isDragActive && !isDragReject
                      ? "Drop the file here"
                      : "Drag & drop a car image or click to upload"}
                  </p>
                </div>
              )}
            </div>

            {imagePreview && (
              <Button
                type="submit"
                className="mt-4"
                disabled={!searchImage || isUploading}
              >
                {isUploading ? "Uploading..." : "Search with Image"}
              </Button>
            )}
          </form>
        </div>
      )}
    </div>
  );
};

export default HomeSearch;
