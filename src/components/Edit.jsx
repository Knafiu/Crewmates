import { useEffect, useState } from "react";
import { supabase } from "../client";
import { useNavigate, useParams } from "react-router-dom";

export default function Edit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const colors = ['Red', 'Green', 'Blue', 'Purple', 'Yellow', 'Orange', 'Pink', 'Rainbow'];

  const [crewmate, setCrewmate] = useState({
    name: "",
    speed: "",
    color: "Red"
  });

  useEffect(() => {
    async function fetchCrewmate() {
      const { data, error } = await supabase
        .from("Crewmates")
        .select()
        .eq("id", id)
        .single();

      if (error) {
        console.error(error);
      } else {
        setCrewmate(data);
      }
    }

    fetchCrewmate();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;
    setCrewmate((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function updateCrewmate(event) {
    event.preventDefault();

    const { error } = await supabase
      .from("Crewmates")
      .update({
        name: crewmate.name,
        speed: Number(crewmate.speed),
        color: crewmate.color
      })
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Error updating crewmate");
      return;
    }

    navigate(`/crewmate/${id}`);
  }

  async function deleteCrewmate() {
    const { error } = await supabase
      .from("Crewmates")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Error deleting crewmate");
      return;
    }

    navigate("/gallery");
  }

  return (
    <section className="form-card">
      <h1>Edit Crewmate</h1>

      <form onSubmit={updateCrewmate}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            name="name"
            type="text"
            value={crewmate.name || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="speed">Speed</label>
          <input
            id="speed"
            name="speed"
            type="number"
            value={crewmate.speed || ""}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="color">Color</label>
          <select
            id="color"
            name="color"
            value={crewmate.color || "Red"}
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
            Save Changes
          </button>
          <button type="button" onClick={deleteCrewmate} className="btn btn-danger">
            Delete Crewmate
          </button>
        </div>
      </form>
    </section>
  );
}