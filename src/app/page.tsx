"use client";

import Link from "next/link";
import { RECIPES } from "../lib/recipes";

export default function HomePage() {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Popular Recipes</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {RECIPES.map((recipe) => (
          <article key={recipe.id} className="bg-white rounded-lg shadow hover:shadow-lg transition">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={recipe.image} alt={recipe.title} className="w-full h-40 object-cover rounded-t-lg" />
            <div className="p-4">
              <h3 className="text-lg font-semibold">{recipe.title}</h3>
              <p className="text-sm text-gray-600">{recipe.description}</p>
              <Link href={`/recipe/${recipe.id}`}>
                <span className="mt-3 inline-block bg-orange-600 text-white px-3 py-1 rounded hover:bg-orange-700 cursor-pointer">
                  View Recipe
                </span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
