import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

const DirectorContainer = () => {
  const [directors, setDirectors] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/directors")
      .then((r) => {
        if (!r.ok) {
          throw new Error("failed to fetch directors");
        }
        return r.json();
      })
      .then(setDirectors)
      .catch(console.log);
  }, []);

  const addDirector = (director) => {
    setDirectors((current) => [...current, director]);
  };

  const updateDirector = (updated) => {
    setDirectors((current) =>
      current.map((d) => (d.id === updated.id ? updated : d))
    );
  };

  return (
    <>
      <NavBar />
      <main>
        <h1>Welcome to the Director&apos;s Directory!</h1>
        {/* Child routes get the shared state through outlet context */}
        <Outlet context={{ directors, addDirector, updateDirector }} />
      </main>
    </>
  );
};

export default DirectorContainer;
