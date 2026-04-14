import db from "$lib/db.js";


export async function load() {
  

  const allMovies = await db.getMovies();


  return {
    movies: allMovies
  };
}