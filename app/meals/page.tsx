import Link from "next/link";
import classes from "./page.module.css";
import MealsGrid from "@/components/meals/meals-grid";
import { getMeals } from "@/lib/meals";
import { Suspense } from "react";
import Loading from "./loading-out";
import { type Metadata } from "next";

export const metadata: Metadata = {
  title: "All Meals 🍖",
  description: "Browse all our meals",
};


async function RenderMeals() {
  const meals = await getMeals()

  return <MealsGrid meals={meals} />
}

function Meals() {

  return (
    <>
      <header className={classes.header}>
        <h1>Delicious meals, created <span className={classes.highlight}>by you</span></h1>
        <p >Choose your favorite recipe and cook it yourself</p>
        <p className={classes.cta}>
          <Link href="/meals/share">
            Share your favorite recipe
          </Link>
        </p>

      </header>

      <main className={classes.main}>
        <Suspense fallback={<Loading />}>
          <RenderMeals />
        </Suspense>
      </main>
    </>

  );
}

export default Meals;