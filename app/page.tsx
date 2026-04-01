"use client";

import HeroSection from "@/components/HeroSection";
import { API_URL, IMAGE_PATH } from "@/constants";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const [movies, setMovies] = useState<IMovie[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const fetchMovies = async (query = "") => {
      try {
        console.log("API KEY:", process.env.NEXT_PUBLIC_TMDB_API_KEY);



        const response = await fetch(
          query ? `${API_URL}/search/movie?query=${encodeURIComponent(query)}` :
          `${API_URL}/discover/movie`, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          },
        });

        const data = await response.json();
        setMovies(data.results || []);
        console.log("data: ", data);
      } catch (error) {
        console.error(error);
      }
    };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchMovies();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchMovies(searchQuery);
    }, 500)

    return () => {
      clearTimeout(timer);
    }
  }, [searchQuery])

  return (
    <>
      <HeroSection
        movies={movies.slice(0, 5)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <div className="flex flex-col m-10 mt-10">
        <div className="mb-10">
          <h2 className="text-3xl font-bold text-alabaster mb-3">
            {searchQuery ? `Results for ${searchQuery}` : "Popular Right Now"} 
          </h2>
          <p className="text-lg text-santas-gray">
            Explore what everyone is watching
          </p>
        </div>
      

      <div className="grid grid-cols-5 gap-6">
        {movies.map((movie) => (
          <Link key={movie.id} href={`/movies/${movie.id}`} className="group">
            <div className="relative cursor-pointer group overflow-hidden rounded-xl">
              <Image
                className="group-hover:scale-110 duration-500 h-full w-full object-cover"
                src={
                  movie.poster_path
                    ? `${IMAGE_PATH}${movie.poster_path}`
                    : "/placeholder-image.svg"
                }
                width={250}
                height={250}
                alt={movie.title}
              />
              <div className="absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-black/70 px-2.5 py-1 backdrop-blur-sm">
                <Star className="h-3.5 w-3.5 text-saffron fill-saffron" />
                <span>{movie.vote_average.toFixed(1)}</span>
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
              <div className="absolute bottom-0 left-0 right-0 px-4 opacity-0 group-hover:opacity-100">
                <p className="line-clamp-4 text-lg text-white/90 text-center">
                  {movie.overview}
                </p>
              </div>
            </div>

            <div className="mt-3 px-1">
              <h3 className="font-semibold transition-colors group-hover:text-red-500">
                {movie.title}
              </h3>
              {/* <p className="text-sm text-santas-gray">{new Date(movie.release_date).getFullYear()}</p> */}
              <p className="text-sm text-santas-gray">
                {movie.release_date?.split("-")[0] || "N/A"}
              </p>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </>
  );
}
