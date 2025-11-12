'use server'

import { redirect } from "next/navigation";
import { saveMeal } from "./meals";
import { revalidatePath } from "next/cache";

interface MealsItemProp {
  title: string,
  image: File,
  summary: string,
  creator: string,
  creator_email: string,
  instructions: string,
  slug: string
}

export async function shareMeal(prevState: object, formData: FormData) {
  function isValidText(text: string) {
    return !text || text.trim() === ""
  }

  const meal: MealsItemProp = {
    title: formData.get("title") as string,
    image: formData.get("image") as File,
    summary: formData.get("summary") as string,
    creator: formData.get("name") as string,
    instructions: formData.get("instructions") as string,
    creator_email: formData.get("email") as string,
    slug: ""
  }

  if (
    isValidText(meal.title) ||
    isValidText(meal.summary) ||
    isValidText(meal.creator) ||
    isValidText(meal.creator_email) ||
    isValidText(meal.instructions) ||
    !meal.creator_email.includes("@") ||
    !meal.image || meal.image.size === 0
  ) {
    return {
      message: "Invalid input"
    }
  }
  await saveMeal(meal);
  revalidatePath("/meals")
  redirect("/meals")
}

