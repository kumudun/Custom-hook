// src/App.jsx

import SingleCounter from './SingleCounter';
import './App.css';
import useLocalStorage from "./useLocalStorage";


const App = () => {
  const [name, setName] = useLocalStorage("name", "");
  const [born, setBorn] = useLocalStorage("born", "");
  const [height, setHeight] = useLocalStorage("height", "");


  return (
    <div className="app-container">

      {/* ------ FORM SECTION ------ */}
      <h2>User Info Form</h2>
      <form>
        <div>
          Name:
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        <br />

        <div>
          Birthdate:
          <input
            type="date"
            value={born}
            onChange={(event) => setBorn(event.target.value)}
          />
        </div>

        <br />

        <div>
          Height:
          <input
            type="number"
            value={height}
            onChange={(event) => setHeight(event.target.value)}
          />
        </div>
      </form>

      <div className="form-output">
        <strong>Output:</strong> {name} {born} {height}
      </div>


      {/* ------ COUNTERS SECTION ------ */}
      <h2>Multiple Counters</h2>
      <div className="counters-container">
        <SingleCounter />
        <SingleCounter />
        <SingleCounter />
      </div>

    </div>
  );
};

export default App;
