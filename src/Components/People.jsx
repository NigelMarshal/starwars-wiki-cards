import { useQuery } from "@tanstack/react-query";
import Person from "./Person";

const fetchPeople = async () => {
  const res = await fetch("https://swapi.dev/api/people/");
  if (!res.ok) throw new Error(`SWAPI answered ${res.status}`);
  return res.json();
};

const People = () => {
  const { data, status } = useQuery({
    queryKey: ["people"],
    queryFn: fetchPeople,
  });

  return (
    <div>
      <h2>People</h2>
      {status === "pending" && <div>Loading data</div>}

      {status === "error" && <div>Error fetching data</div>}

      {status === "success" && (
        <div>
          {data.results.map((person) => (
            <Person key={person.name} person={person} />
          ))}
        </div>
      )}
    </div>
  );
};

export default People;
