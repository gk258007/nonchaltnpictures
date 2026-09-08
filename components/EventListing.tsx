"use client";

import React from "react";
import Link from "next/link";

interface Event {
  id: string;
  title: string;
  description: string;
  link: string;
}

const events: Event[] = [
  {
    id: "movie-screening-1",
    title: "Movie Screening: The Grand Adventure",
    description: "Join us for a special screening of 'The Grand Adventure'.",
    link: "/movie/the-grand-adventure",
  },
  {
    id: "film-workshop-1",
    title: "Film Making Workshop",
    description: "Learn the basics of filmmaking from industry experts.",
    link: "/movie/film-making-workshop",
  },
];

export default function EventListing() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-center mb-12">Upcoming Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"
          >
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-2">
                {event.title}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                {event.description}
              </p>
              <Link
                href={event.link}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded transition duration-300"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
