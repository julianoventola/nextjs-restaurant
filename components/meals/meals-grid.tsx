import MealItem from "./meal-item";
import classes from "./meals-grid.module.css";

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

function MealsGrid({ meals }: { meals: MealsItemProp[] }) {
  return (
    <>
      <ul className={classes.meals}>
        {meals.map((meal) => (
          <li key={meal.id}>
            <MealItem {...meal} />
          </li>
        ))}
      </ul>
    </>
  );
}

export default MealsGrid;