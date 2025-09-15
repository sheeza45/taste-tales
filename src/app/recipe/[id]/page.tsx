"use client";

import { useParams, useRouter } from "next/navigation";
import { RECIPES } from "../../../lib/recipes";

export default function RecipePage() {
  const params = useParams();
  const router = useRouter();
  const recipe = RECIPES.find((r) => r.id === Number(params?.id));

  if (!recipe) {
    return <div className="text-center mt-20">Recipe not found.</div>;
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={recipe.image} alt={recipe.title} className="w-full h-56 object-cover rounded mb-4" />
      <h2 className="text-2xl font-bold mb-2">{recipe.title}</h2>
      <p className="text-gray-600 mb-4">{recipe.description}</p>

      <h3 className="font-semibold text-lg mb-2">Ingredients</h3>
      <ul className="list-disc list-inside space-y-1 mb-4">
        {recipe.ingredients.map((ing, idx) => (
          <li key={idx}>{ing}</li>
        ))}
      </ul>

      <h3 className="font-semibold text-lg mb-2">Steps</h3>
      <ol className="list-decimal list-inside space-y-2">
        {recipe.steps.map((step, idx) => (
          <li key={idx}>{step}</li>
        ))}
      </ol>

      <button
        onClick={() => router.back()}
        className="mt-6 px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700"
      >
        Back
      </button>
    </div>
  );
}
