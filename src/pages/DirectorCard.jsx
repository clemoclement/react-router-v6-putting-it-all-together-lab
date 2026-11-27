import { Link, Outlet, useOutletContext, useParams } from "react-router-dom";

function DirectorCard() {
  const context = useOutletContext();
  const { id } = useParams();
  const director = context.directors.find((d) => String(d.id) === id);

  if (!director) {
    return <h2>Director not found.</h2>;
  }

  return (
    <div>
      <h2>{director.name}</h2>
      <p>{director.bio}</p>
      <h3>Movies:</h3>
      <ul>
        {director.movies.map((movie) => (
          <li key={movie.id}>
            <Link to={`movies/${movie.id}`}>{movie.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="movies/new">Add New Movie</Link>
      {/* Pass the context down, plus this page's director, to MovieForm/MovieCard */}
      <Outlet context={{ ...context, director }} />
    </div>
  );
}

export default DirectorCard;
