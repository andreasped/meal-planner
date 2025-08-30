"use client"
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Recipe {
  id: number;
  title: string;
  image: string;
}

export function RecipeSearch() {
  const [query, setQuery] = useState("");
  const [number, setNumber] = useState(10);
  const [recipes, setRecipes] = useState<Recipe[]>([]);

  const handleSearch = async () => {
    const res = await fetch(`/api/recipes?query=${query}&number=${number}`);
    const data = await res.json();
    setRecipes(data.results || []);
  };

  return (
    <>
      <div className="flex flex-col items-center">
        <label htmlFor="number">Number of recipes: {number}</label>
        <input
          type="range"
          id="number"
          className="w-full"
          min="1"
          max="50"
          value={number}
          onChange={(e) => setNumber(Number(e.target.value))}
        />
      </div>

      <form className="flex flex-row justify-center gap-1" onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
        <input
          type="text"
          className="border border-gray-300 rounded py-2 px-4"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search recipes..."
        />
        <button className="bg-blue-600 text-white py-2 px-4 rounded">
          Search
        </button>
      </form>

      {recipes.length > 0 && (
      <div className="overflow-auto max-h-[450px]">
        <ul className="mt-4 text-center flex flex-col items-center gap-6">
          {recipes.map((recipe) => (
          <li key={recipe.id} className="p-2 flex flex-col items-center">
            <Image
            src={recipe.image}
            alt={recipe.title}
            width={200}
            height={200}
            className="rounded-2xl"
            />
            <Link
              href={`https://www.google.com/search?q=${encodeURIComponent(recipe.title)}`}
              target="_blank"
              className="hover:text-blue-600 cursor-pointer mt-2"
            >
              {recipe.title}
            </Link>
          </li>
          ))}
        </ul>
      </div>
      )}
    </>
  );
}
