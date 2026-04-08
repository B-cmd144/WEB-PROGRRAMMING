import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="hero card">
      <h2>Trade Skills. Build Community.</h2>
      <p>
        SkillSwap is a MERN-based platform where members exchange expertise in coding,
        design, language learning, content creation, and more.
      </p>
      <div className="hero-actions">
        <Link to="/register" className="btn-primary">Get Started</Link>
        <Link to="/skills" className="btn-secondary">Browse Skills</Link>
      </div>
    </section>
  );
}
