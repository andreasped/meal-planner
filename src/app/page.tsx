import { RecipeSearch } from "@/components/RecipeSearch";

export default function Home() {
  return (
    <>
    <div className="flex flex-col items-center justify-center gap-5">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-600">Meal Planner</h1>
        <p>Click the recipe title to search for it on Google.</p>
      </div>
      <RecipeSearch />
    </div>
    </>
  );
}
