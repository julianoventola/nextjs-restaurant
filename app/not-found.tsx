import classes from "./meals/error.module.css";

function NotFound() {
  return (
    <>
      <main className={classes.container}>
        <h1 className={classes.error}>404 - Not Found!</h1>
        <p>Page was not found 😅</p>
      </main>
    </>
  );
}

export default NotFound;