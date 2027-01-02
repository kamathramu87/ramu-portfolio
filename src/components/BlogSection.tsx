import { Link } from 'react-router-dom';
import { blogPosts, getLatestPosts } from '../data/blog';

const LIMIT = 3;

export default function BlogSection() {
  return (
    <section id="writing" className="section">
      <h2>What I write about</h2>
      <ul className="links">
        {getLatestPosts(LIMIT).map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              <h3>{post.shortTitle ?? post.title}</h3>
              <span>{post.readTime}</span>
            </Link>
          </li>
        ))}
      </ul>
      {blogPosts.length > LIMIT && (
        <div className="actions">
          <Link to="/blog" className="btn btn-line">All articles</Link>
        </div>
      )}
    </section>
  );
}
