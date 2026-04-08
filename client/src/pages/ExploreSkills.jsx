import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config.js';

export default function ExploreSkills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadSkills() {
      try {
        const response = await fetch(`${API_BASE_URL}/skills/featured`);
        const data = await response.json();
        setSkills(Array.isArray(data) ? data : []);
      } finally {
        setLoading(false);
      }
    }

    loadSkills();
  }, []);

  return (
    <section className="card">
      <h2>Explore Skills (React API Integration)</h2>
      {loading && <p>Loading skills from backend...</p>}
      {!loading && skills.length === 0 && <p>No skills found yet. Add skills via API.</p>}
      <div className="grid-cards">
        {skills.map((skill) => (
          <article className="mini-card" key={skill._id || skill.title}>
            <h3>{skill.title}</h3>
            <p>{skill.category}</p>
            <small>Level: {skill.level || 'Beginner'}</small>
            <br />
            <small>By: {skill.ownerName || 'Anonymous'}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
