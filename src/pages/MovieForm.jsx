import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

function MovieForm() {
  const [title, setTitle] = useState("");
  const [time, setTime] = useState("");
  const [genres, setGenres] = useState("");

  const navigate = useNavigate();
  const { director, updateDirector } = useOutletContext();

  if (!director) {
    return <h2>Director not found.</h2>;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMovie = {
      id: uuidv4(),
      title,
      time: parseInt(time),
      genres: genres.split(",").map((genre) => genre.trim()),
    };
    fetch(`http://localhost:4000/directors/${director.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ movies: [...director.movies, newMovie] }),
    })
      .then((r) => {
        if (!r.ok) {
          throw new Error("failed to add movie");
        }
        return r.json();
      })
      .then((updatedDirector) => {
        updateDirector(updatedDirector);
        navigate(`/directors/${director.id}/movies/${newMovie.id}`);
      })
      .catch(console.log);
  };

  return (
    <div>
      <h2>Add New Movie</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Title: </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="time">Duration (minutes): </label>
          <input
            id="time"
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="genres">Genres (comma-separated): </label>
          <input
            id="genres"
            type="text"
            value={genres}
            onChange={(e) => setGenres(e.target.value)}
          />
        </div>
        <button type="submit">Add Movie</button>
      </form>
    </div>
  );
}

export default MovieForm;
