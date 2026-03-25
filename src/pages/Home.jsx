import './pages.css';

export default function Home() {
  return (
    <div className="page-container">
      <div className="hero">
        <h1>Welcome to BlogHub</h1>
        <p>Where creators share their stories and inspire the world.</p>
        <div className="cta-buttons">
          <button className="btn btn-primary">Start Reading</button>
          <button className="btn btn-secondary">Create a Blog</button>
        </div>
      </div>

      <section className="featured-blogs">
        <h2>Featured Stories</h2>
        <div className="blog-grid">
          <div className="blog-card">
            <h3>Getting Started with React</h3>
            <p>Learn the fundamentals of React and build modern web applications.</p>
            <a href="#read">Read More →</a>
          </div>
          <div className="blog-card">
            <h3>Web Development Best Practices</h3>
            <p>Master the essential practices that make your code clean and maintainable.</p>
            <a href="#read">Read More →</a>
          </div>
          <div className="blog-card">
            <h3>The Future of Frontend</h3>
            <p>Explore emerging technologies and trends shaping the frontend landscape.</p>
            <a href="#read">Read More →</a>
          </div>
        </div>
      </section>
    </div>
  );
}
