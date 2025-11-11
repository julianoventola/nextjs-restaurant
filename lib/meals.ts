import sql from "better-sqlite3";

const db = sql("meals.db")

interface MealsItemProp {
  id: string,
  title: string,
  slug: string,
  image: string,
  summary: string,
  creator: string,
  creator_email?: string,
  instructions?: string
}

export async function getMeals(): Promise<MealsItemProp[]> {
  await new Promise((resolve) => setTimeout(resolve, 1000))
  //throw new Error("Error to fetch");
  return db.prepare("SELECT * FROM meals").all() as MealsItemProp[]
}

export function getMeal(slug: string): MealsItemProp {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug) as MealsItemProp
}