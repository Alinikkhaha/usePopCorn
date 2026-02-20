import { useEffect, useState } from "react";
import StarRating from "./StarRating";

// const tempMovieData = [
//   {
//     imdbID: "tt1375666",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt0133093",
//     Title: "The Matrix",
//     Year: "1999",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
//   },
//   {
//     imdbID: "tt6751668",
//     Title: "Parasite",
//     Year: "2019",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
//   },
// ];

// const tempWatchedData = [
//   {
//     imdbID: "tt1375668",
//     Title: "Inception",
//     Year: "2010",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
//     runtime: 148,
//     imdbRating: 8.8,
//     userRating: 10,
//   },
//   {
//     imdbID: "tt0088764",
//     Title: "Back to the Future",
//     Year: "1985",
//     Poster:
//       "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
//     runtime: 116,
//     imdbRating: 8.5,
//     userRating: 9,
//   },
// ];

// const KEY = "f84fc31d";
const KEY = "cb36c095";

const average = (arr) =>
  arr.reduce((acc, cur, _, arr) => acc + cur / arr.length, 0);

export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedId, setSelectedId] = useState(null);

  const handleSelectMovie = (id) => {
    setSelectedId((Previd) => (Previd == id ? null : id));
  };

  const handleCloseMovie = () => {
    setSelectedId(
      // (selectedMovie) =>
      // selectedMovie == selectedId ? null : selectedMovie
      null
    );
  };

  const handleAddWatched = (movie) => {
    setWatched((watched) => [...watched, movie]);
  };

  const handleDeleteItemFromWatched = (id) => {
    setWatched((watched) => watched.filter((f) => f.imdbID !== id));
  };

  useEffect(() => {
    const controller = new AbortController();

    const fetchMovies = async () => {
      try {
        setIsLoading(true);
        setError("");
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
          { signal: controller.signal }
        );
        if (!res.ok) {
          throw new Error("Something went wrong with fetching movies");
        }
        const data = await res.json();
        if (data.Response == "False") {
          throw new Error("Movie not found");
        }
        setMovies(data.Search);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (query.length < 3) {
      setMovies([]);
      setError("");
      return;
    }
    fetchMovies();

    return () => controller.abort();
  }, [query]);

  return (
    <>
      <NavBar>
        <Search query={query} setQuery={setQuery} />
        <NumResults movies={movies} />
      </NavBar>

      <Main>
        <Box>
          {isLoading && <Loader />}
          {!isLoading && !error && (
            <MoviesList movies={movies} onSelectMovie={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>
        <Box>
          {selectedId ? (
            <MovieDetails
              selectedId={selectedId}
              onCloseMovie={handleCloseMovie}
              onAddWatched={handleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              <WatchedSummary watched={watched} />
              <WatchedMoviesList
                watched={watched}
                onDeleteItemFromWatched={handleDeleteItemFromWatched}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}

const Loader = () => {
  return (
    <p className="flex justify-center items-center h-screen">Loading...</p>
  );
};

const ErrorMessage = ({ message }) => {
  return (
    <p className="flex justify-center items-center h-screen">
      <span>⛔</span> {message}
    </p>
  );
};

const NavBar = ({ children }) => {
  return (
    <nav className="nav-bar grid grid-cols-3 items-center bg-[#6741d9] px-8 rounded-md h-16">
      <Logo />
      {children}
    </nav>
  );
};

const Logo = () => {
  return (
    <div className="logo flex items-center text-2xl font-semibold">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
};

const Search = ({ query, setQuery }) => {
  return (
    <input
      className="search text-[#dee2e6] bg-[#7950f2] justify-self-center w-96 rounded-md px-3 py-2 focus:outline-none focus:-translate-y-1 duration-300"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
};

const NumResults = ({ movies }) => {
  return (
    <p className="num-results font-medium text-lg justify-self-end">
      Found <strong>{movies?.length}</strong> results
    </p>
  );
};

const Main = ({ children }) => {
  return (
    <main className="flex justify-center mt-6 h-[calc(100vh-72px-3*24px)] gap-x-10">
      {children}
    </main>
  );
};

const Box = ({ children }) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box bg-[#2b3035] max-w-sm w-md relative overflow-auto">
      <button
        className="btn-toggle absolute right-4 top-2 bg-[#212529] aspect-[1] px-2 cursor-pointer rounded-full"
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? "–" : "+"}
      </button>
      {isOpen && children}
    </div>
  );
};

const MoviesList = ({ movies, onSelectMovie, onCloseMovie }) => {
  return (
    <ul className="list divide-y divide-gray-700">
      {movies?.map((movie) => (
        <Movie
          movie={movie}
          key={movie.imdbID}
          onSelectMovie={onSelectMovie}
          onCloseMovie={onCloseMovie}
        />
      ))}
    </ul>
  );
};

const Movie = ({ movie, onSelectMovie }) => {
  return (
    <li
      key={movie.imdbID}
      className="grid grid-cols-[50px_1fr] grid-rows-[auto_auto] gap-x-5 py-4 px-8 hover:bg-[#343a40] duration-500"
      onClick={() => onSelectMovie(movie.imdbID)}
    >
      <img
        src={movie.Poster}
        className="self-center"
        alt={`${movie.Title} poster`}
      />
      <h3 className="row-start-1 col-start-2 text-lg font-semibold mb-7">
        {movie.Title}
      </h3>
      <div className="col-start-2 row-start-1 self-end flex flex-col gap-5">
        <p className="flex gap-2">
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
};

const MovieDetails = ({ selectedId, onCloseMovie, onAddWatched, watched }) => {
  const [movie, setMovie] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [userRating, setUserRating] = useState("");
  const isWatched = watched.map((f) => f.imdbID).includes(selectedId);
  const watchedUSerRating = watched.find(
    (movie) => movie.imdbID == selectedId
  )?.userRating;

  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;

  const handleAdd = () => {
    const newWatchedMovie = {
      imdbID: selectedId,
      title,
      year,
      poster,
      imdbRating: +imdbRating,
      userRating,
      runtime: +runtime.split(" ").at(0),
    };

    onAddWatched(newWatchedMovie);
    onCloseMovie();
  };

  useEffect(() => {
    const getMovieDetails = async () => {
      setIsLoading(true);
      const res = await fetch(
        `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedId}`
      );
      const data = await res.json();
      setMovie(data);
      setIsLoading(false);
    };

    getMovieDetails();
  }, [selectedId]);

  useEffect(() => {
    const callback = (e) => {
      if (e.code == "Escape") {
        onCloseMovie();
      }
    };

    document.addEventListener("keydown", callback);

    return () => document.removeEventListener("keydown", callback);
  }, [onCloseMovie]);

  useEffect(() => {
    if (!title) return;
    document.title = `Movie | ${title}`;

    return () => (document.title = "usePopcorn");
  }, [title]);

  return (
    <div className="details flex flex-col gap-10">
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <header className="flex bg-[#343a40]">
            <button
              className="absolute aspect-[1] rounded-full px-1 flex items-center justify-center text-black text-lg bg-white top-2 left-2 shadow-md cursor-pointer"
              onClick={onCloseMovie}
            >
              <ion-icon name="arrow-back-outline"></ion-icon>
            </button>
            <img
              src={poster}
              className="w-44 h-52"
              alt={`Poster of ${movie} movie`}
            />

            <div className="details-overview flex flex-col justify-start gap-4 px-9 w-full py-5">
              <h2 className="text-xl font-semibold">{title}</h2>
              <p className="text-sm">
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>

          <section className="text-sm flex flex-col justify-center px-6 gap-4 items-center mb-5">
            <div className="bg-[#343a40] px-10 py-3 rounded-lg flex flex-col gap-5 relative">
              {!isWatched ? (
                <>
                  <StarRating
                    size={20}
                    maxRating={10}
                    color="#fcc419"
                    onSetRating={setUserRating}
                  />
                  {userRating > 0 && (
                    <button
                      className="py-2 bg-[#6741d9] rounded-full w-full cursor-pointer"
                      onClick={handleAdd}
                    >
                      + Add to list
                    </button>
                  )}
                </>
              ) : (
                <p>
                  You already rated this movie {watchedUSerRating}
                  <span>⭐</span>
                </p>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p className="text-left">Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
};

const WatchedSummary = ({ watched }) => {
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));

  return (
    <div className="summary p-6 grid gap-3 bg-[#343a40] rounded-xl shadow-[0_1.2rem_2.4rem_rgba(0,0,0,0.2)]">
      <h2>Movies you watched</h2>
      <div className="flex gap-4">
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating.toFixed(2)}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating.toFixed(2)}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime.toFixed(2)} min</span>
        </p>
      </div>
    </div>
  );
};

const WatchedMoviesList = ({ watched, onDeleteItemFromWatched }) => {
  return (
    <ul className="list divide-y divide-gray-700">
      {watched.map((movie) => (
        <WatchedMovie
          movie={movie}
          key={movie.imdbID}
          onDeleteItemFromWatched={onDeleteItemFromWatched}
        />
      ))}
    </ul>
  );
};

const WatchedMovie = ({ movie, onDeleteItemFromWatched }) => {
  return (
    <li
      key={movie.imdbID}
      className="grid grid-cols-[40px_1fr] grid-rows-[auto_auto] gap-x-5 py-4 px-8"
    >
      <img src={movie.poster} alt={`${movie.title} poster`} />
      <h3 className="col-start-2 row-start-1 text-lg font-semibold">
        {movie.title}
      </h3>
      <div className="col-start-2 row-start-1 self-end flex gap-5">
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
      </div>
      <div className="col-start-3 flex items-center">
        <button
          className="bg-red-600 rounded-full px-0.75 text-black cursor-pointer text-sm"
          onClick={() => onDeleteItemFromWatched(movie.imdbID)}
        >
          ⨉
        </button>
      </div>
    </li>
  );
};
