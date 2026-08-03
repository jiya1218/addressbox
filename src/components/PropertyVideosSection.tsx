"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Play, Video } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PropertyVideo {
  id: string | number;
  title: string;
  duration: string;
  thumbnail: string;
}

const propertyVideos: PropertyVideo[] = [
  {
    id: 1,
    title: "Inside 4 BHK Penthouse Walkthrough in South Bopal",
    duration: "2:45",
    thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80"
  },
  {
    id: 2,
    title: "GIFT City Smart Apartment Virtual Tour",
    duration: "3:10",
    thumbnail: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80"
  },
  {
    id: 3,
    title: "Science City Luxury Villa Drone View",
    duration: "1:50",
    thumbnail: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80"
  },
  {
    id: 4,
    title: "Sindhu Bhavan Road Commercial Office Showcase",
    duration: "4:05",
    thumbnail: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&q=80"
  },
  {
    id: 5,
    title: "Sargasan Gandhinagar 3 BHK Sample House Tour",
    duration: "2:15",
    thumbnail: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80"
  },
  {
    id: 6,
    title: "Shantigram Golf Course Township Aerial View",
    duration: "3:30",
    thumbnail: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80"
  }
];

export default function PropertyVideosSection() {
  const [activeVideo, setActiveVideo] = useState<PropertyVideo | null>(null);

  return (
    <section className="py-12 bg-slate-900 text-white border-y border-slate-800">
      <div className="addressbox-container">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
              <Video className="w-3.5 h-3.5" />
              <span>Video Tours & Walkthroughs</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Latest Videos
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {propertyVideos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setActiveVideo(vid)}
              className="group relative rounded-2xl overflow-hidden aspect-[3/4] cursor-pointer border border-slate-800 hover:border-amber-500 transition-all duration-300 shadow-md hover:shadow-2xl"
            >
              {/* Thumbnail */}
              <Image
                src={vid.thumbnail}
                alt={vid.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Play Button Overlay */}
              <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-amber-500/90 text-slate-950 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-5 h-5 fill-slate-950 ml-0.5" />
                </div>
              </div>

              {/* Duration Badge */}
              <div className="absolute top-2 right-2 bg-slate-950/80 text-[10px] font-bold text-white px-2 py-0.5 rounded-full">
                {vid.duration}
              </div>

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent p-3 pt-6">
                <p className="text-xs font-bold text-white line-clamp-2 leading-snug group-hover:text-amber-300 transition-colors">
                  {vid.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
