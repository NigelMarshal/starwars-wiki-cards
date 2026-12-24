import { useState } from "react";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import Planet from "./Planet";

const fetchPlanets = async (page) => {
  const res = await fetch(`https://swapi.dev/api/planets/?page=${page}`);
  if (!res.ok) throw new Error(`SWAPI answered ${res.status}`);
  return res.json();
};

const Planets = () => {
  const [page, setPage] = useState(1);
  const { data, status, isPlaceholderData } = useQuery({
    queryKey: ["planets", page],
    queryFn: () => fetchPlanets(page),
    placeholderData: keepPreviousData,
  });

  return (
    <div>
      <h2>Planets</h2>

      {status === "pending" && <div>Loading data</div>}

      {status === "error" && <div>Error fetching data</div>}

      {status === "success" && (
        <>
          <button
            onClick={() => setPage((old) => Math.max(old - 1, 1))}
            disabled={page === 1}
          >
            Previous Page
          </button>
          <span>{page}</span>
          <button
            onClick={() => setPage((old) => old + 1)}
            disabled={isPlaceholderData || !data.next}
          >
            Next page
          </button>
          <div>
            {data.results.map((planet) => (
              <Planet key={planet.name} planet={planet} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Planets;
