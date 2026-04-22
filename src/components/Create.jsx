import { supabase } from "../client";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Create() {
  const colors = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow'];
  const navigate = useNavigate();

  const [crewmate, setCrewmate] = useState({
    name: "",
    speed: "",
    color: "Red"
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setCrewmate((prev) => ({
      ...prev,
      [name]: value
    }));
  }
  

  async function createCrewmate(event) {
    event.preventDefault();

    const { error } = await supabase
      .from("Crewmates")
      .insert([
        {
          name: crewmate.name,
          speed: Number(crewmate.speed),
          color: crewmate.color
        }
      ]);

    if (error) {
      console.error(error);
      alert("Error creating crewmate");
      return;
    }

    navigate("/gallery");
  }

  return (
    <section className="form-card">
      <h1>Create a New Crewmate</h1>

      <form onSubmit={createCrewmate}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter crewmate name"
            value={crewmate.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="speed">Speed</label>
          <input
            type="number"
            id="speed"
            name="speed"
            placeholder="Enter speed in mph"
            value={crewmate.speed}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="color">Color</label>
          <select
            id="color"
            name="color"
            value={crewmate.color}
            onChange={handleChange}
          >
            {colors.map((color) => (
              <option key={color} value={color}>
                {color}
              </option>
            ))}
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Create Crewmate
          </button>
        </div>
      </form>
    </section>
  );
}