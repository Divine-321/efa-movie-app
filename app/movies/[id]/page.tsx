// app/movies/[id]/page.tsx
"use client";

import { API_URL, IMAGE_PATH } from "@/constants";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { Star, Clock, Calendar, ArrowLeft, Popcorn } from "lucide-react";

interface IMovieDetail {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  vote_average: number;
  vote_count: number;
  release_date: string;
  runtime: number;
  genres: { id: number; name: string }[];
  tagline: string;
}

export default function MovieDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const [movie, setMovie] = useState<IMovieDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const response = await fetch(`${API_URL}/movie/${id}`, {
          headers: {
            accept: "application/json",
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_TMDB_API_KEY}`,
          },
        });
        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchMovie();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-woodsmoke">
        <div className="flex flex-col items-center gap-4">
          <Popcorn className="h-10 w-10 text-red-500 animate-bounce" />
          <p className="text-santas-gray text-lg">Loading movie...</p>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen bg-woodsmoke">
        <p className="text-santas-gray text-lg">Movie not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-woodsmoke text-white">
      {/* Backdrop */}
      <div className="relative h-[55vh] w-full">
        {movie.backdrop_path && (
          <Image
            src={`${IMAGE_PATH}${movie.backdrop_path}`}
            alt={movie.title}
            fill
            className="object-cover"
            priority
          />
        )}
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-woodsmoke via-woodsmoke/60 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-woodsmoke/80 via-transparent to-transparent" />

        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-6 left-6 flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/40 hover:bg-black/60 backdrop-blur-sm px-4 py-2 rounded-xl"
        >
          <ArrowLeft className="h-4 w-4" />
          <span className="text-sm font-medium">Back</span>
        </button>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto px-8 -mt-48 relative z-10 pb-20">
        <div className="flex gap-10">
          {/* Poster */}
          <div className="shrink-0">
            <div className="w-52 rounded-2xl overflow-hidden shadow-2xl ring-1 ring-white/10">
              <Image
                src={
                  movie.poster_path
                    ? `${IMAGE_PATH}${movie.poster_path}`
                    : "/placeholder-image.svg"
                }
                alt={movie.title}
                width={208}
                height={312}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-end pb-2">
            {/* Genres */}
            {movie.genres?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {movie.genres.map((g) => (
                  <span
                    key={g.id}
                    className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <h1 className="text-5xl font-black tracking-tight mb-2">
              {movie.title}
            </h1>

            {movie.tagline && (
              <p className="text-lg text-santas-gray italic mb-4">
                "{movie.tagline}"
              </p>
            )}

            {/* Meta row */}
            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-1.5">
                <Star className="h-4 w-4 text-saffron fill-saffron" />
                <span className="font-bold text-lg">
                  {movie.vote_average.toFixed(1)}
                </span>
                <span className="text-santas-gray text-sm">
                  ({movie.vote_count?.toLocaleString()} votes)
                </span>
              </div>

              {movie.runtime > 0 && (
                <div className="flex items-center gap-1.5 text-santas-gray">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                </div>
              )}

              {movie.release_date && (
                <div className="flex items-center gap-1.5 text-santas-gray">
                  <Calendar className="h-4 w-4" />
                  <span className="text-sm">
                    {new Date(movie.release_date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </span>
                </div>
              )}
            </div>

            {/* Overview */}
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-widest text-santas-gray mb-2">
                Overview
              </h2>
              <p className="text-white/85 leading-relaxed max-w-2xl">
                {movie.overview || "No overview available."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
