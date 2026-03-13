import { useState, useMemo, useCallback, useReducer, useEffect } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import PhotoCard from "./PhotoCard";
import { favouritesReducer } from "../reducers/favouritesReducer";

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  // Initialize favourites from localStorage
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [],
    () => {
      const stored = localStorage.getItem("favourites");
      return stored ? JSON.parse(stored) : [];
    }
  );

  // Save favourites to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

  const toggleFavourite = (photo) => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: photo,
    });
  };

  if (loading) return <p className="text-center">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
  <div className="px-6">

    <input
      type="text"
      placeholder="Search by author..."
      onChange={handleSearch}
      className="border p-2 w-full mb-4 rounded"
    />

    {/* Favourites Count */}
    <p className="mb-4 font-semibold">
      ⭐ Favourite Photos: {favourites.length}
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

      {filteredPhotos.map((photo) => (
        <PhotoCard
          key={photo.id}
          photo={photo}
          toggleFavourite={toggleFavourite}
          isFav={favourites.some((fav) => fav.id === photo.id)}
        />
      ))}

    </div>

  </div>
  );
}