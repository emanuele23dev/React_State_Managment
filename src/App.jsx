import { useState } from "react";

const voices = [
  { id: 1, label: "React" },
  { id: 2, label: "Angular" },
  { id: 3, label: "Vue" },
  { id: 4, label: "Svelte" },
  { id: 5, label: "Solid" },
];

function App() {
  const [voicesSelected, setVoicesSelected] = useState([]);

  const sel = (voice) => {
    setVoicesSelected((vs) =>
      vs.some((v) => v.id === voice.id)
        ? vs.filter((v) => v.id !== voice.id)
        : [...vs, voice]
    );
  };

  const selStatus = voicesSelected.length === voices.length
    ? 'all' : voicesSelected.length === 0 ? 'none' : 'some';


  return (
    <>
      <h1>React State Managment</h1>
      <div className="container">
        <div className="langs">
        {voices.map((voice) => (
          <span key={voice.id}>
            <label>
              {voice.label}
              <input
                type="checkbox"
                name="langs"
                value={voice.id}
                checked={voicesSelected.some((v) => v.id === voice.id)}
                onChange={(e) => sel(voice)}
              />
            </label>
          </span>
        ))}
      </div>
      <div className={`sel ${selStatus}`}>
        {voicesSelected.length === voices.length
          ? 'All selected!'
          : (
            <>
              Selected: {' '}
              {voicesSelected.length > 0
                ? voicesSelected.map(v => v.label).join(', ')
                : 'None selected!'
              }
            </>
          )
        }
      </div>
      </div>
    </>
  );
}

export default App;
