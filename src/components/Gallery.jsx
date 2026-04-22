import { useEffect, useState } from "react";
import { supabase } from "../client";
import { Link } from "react-router-dom";

export default function Gallery() {
  const [crewmates, setCrewmates] = useState([]);

  useEffect(() => {
    async function fetchCrewmates() {
      const { data, error } = await supabase
        .from("Crewmates")
        .select()
        .order("created_at", { ascending: false });

      if (error) {
        console.error(error);
      } else {
        setCrewmates(data);
      }
    }

    fetchCrewmates();
  }, []);

  function getGlowClass(color) {
    if (!color) return "";
    return `glow-${color.toLowerCase()}`;
  }

  return (
    <>
      <div className="gallery-header">
        <h1>Crewmate Gallery</h1>
        <p>View, edit, and manage your entire crew.</p>
      </div>

      {crewmates.length === 0 ? (
        <div className="empty-state panel">
          <h2>No Crewmates Yet</h2>
          <p>Your ship is empty. Start by creating your first crewmate.</p>
          <Link to="/create" className="btn btn-primary">Create One</Link>
        </div>
      ) : (
        <div className="crewmate-grid">
          {crewmates.map((crewmate) => (
            <div
              key={crewmate.id}
              className={`card ${getGlowClass(crewmate.color)}`}
            >
              <h2>{crewmate.name}</h2>
              <p><strong>Speed:</strong> {crewmate.speed} mph</p>
              <p><strong>Color:</strong> {crewmate.color}</p>

              <div className="card-actions">
                <Link to={`/crewmate/${crewmate.id}`} className="btn btn-primary">
                  Details
                </Link>
                <Link to={`/edit/${crewmate.id}`} className="btn btn-secondary">
                  Edit
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}