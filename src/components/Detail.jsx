import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { supabase } from "../client";

export default function Detail() {
  const { id } = useParams();
  const [crewmate, setCrewmate] = useState(null);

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

  if (!crewmate) {
    return <p>Loading...</p>;
  }

  return (
    <section className="detail-card">
      <h1>{crewmate.name}</h1>

      <div className="detail-stats">
        <div className="stat-box">
          <h3>Speed</h3>
          <p>{crewmate.speed} mph</p>
        </div>

        <div className="stat-box">
          <h3>Color</h3>
          <p>{crewmate.color}</p>
        </div>
      </div>

      <p style={{ color: "#d1d5db", marginBottom: "22px" }}>
        This crewmate is mission-ready and prepared for the next journey.
      </p>

      <Link to={`/edit/${crewmate.id}`} className="btn btn-primary">
        Edit Crewmate
      </Link>
    </section>
  );
}