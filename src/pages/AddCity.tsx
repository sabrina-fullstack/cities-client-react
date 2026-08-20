import { useState } from "react";
import { addCity } from "../services/cityService";

function AddCity() {
  const [cityName, setCityName] = useState("");

  async function handleAddCity() {
    if (cityName === "") {
      return;
    }
    await addCity(cityName);
    setCityName("");
    alert("City added successfully");
  }

  return (
    <div>
      <h1>Add City</h1>
      <input
        type="text"
        placeholder="City name"
        value={cityName}
        onChange={(e) => setCityName(e.target.value)}
      />
      <button onClick={handleAddCity}>Add City</button>
    </div>
  );
}

export default AddCity;
