import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <h1>Build Your Ultimate Crewmate Team</h1>
      <p>
        Create colorful crewmates, track their stats, and assemble the perfect
        squad before launching your next mission into space.
      </p>

      <div className="hero-buttons">
        <Link to="/create" className="btn btn-primary">Create Crewmate</Link>
        <Link to="/gallery" className="btn btn-secondary">View Crew Gallery</Link>
      </div>
    </section>
  );
}