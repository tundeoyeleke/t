// src/App.jsx

import PlayersList from "./PlayersList";

export default function App() {
  return (
    <div className="bg-gray-100 min-h-screen text-center">
      <h1 className="text-3xl font-bold pt-8 text-blue-600">
        FIFA Player Cards
      </h1>
      <PlayersList />
    </div>
  );
}
