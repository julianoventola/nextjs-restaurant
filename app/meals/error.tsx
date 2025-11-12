"use client"

import classes from "./error.module.css";

function Error() {
  return (
    <main className={classes.container}>
      <h1 className={classes.error}>An error ocurred!</h1>
      <p>Failed to fetch meal data. Please try again later.</p>
    </main>
  );
}

export default Error;