import { useState } from "react";
import Navbar from "./Components/Navbar";
import Planets from "./Components/Planets";
import People from "./Components/People";

function App() {
  const [page, setPage] = useState("planets");

  return (
    <div className="App">
      <h1>Star Wars Info</h1>
      <Navbar setPage={setPage} />
      <main className="content">
        {page === "planets" ? <Planets /> : <People />}
      </main>
    </div>
  );
}

export default App;
