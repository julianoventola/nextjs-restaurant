import slugify from "slugify";
import xss from "xss";
import sql from "better-sqlite3";

import fs from "node:fs";

const db = sql("meals.db")

interface MealsItemProp {
  id?: string,
  title: string,
  slug: string,
  image: File | string,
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

export async function saveMeal(meal: MealsItemProp) {
  meal.slug = slugify(meal.title, { lower: true })
  meal.instructions = xss(meal.instructions!)

  const fileExtension = (meal.image as File).name.split(".").pop()
  const fileName = `${meal.slug}.${fileExtension}`
  
  const stream = fs.createWriteStream(`public/images/${fileName}`)
  const bufferedImage = await (meal.image as File).arrayBuffer()
  stream.write(Buffer.from(bufferedImage), (error) => {
    if (error) {
      throw new Error("Saving image failed")
    }
  })
  stream.end();

  meal.image = `/images/${fileName}`

  db.prepare(`
    INSERT INTO meals (title, summary, instructions, creator, creator_email, image, slug)
    VALUES (@title, @summary, @instructions, @creator, @creator_email, @image, @slug)
    `).run(meal)
}