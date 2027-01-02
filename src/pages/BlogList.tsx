import { Link } from 'react-router-dom';
import { blogPosts, getLatestPosts } from '../data/blog';
import { formatDate } from '../formatDate';

export default function BlogList() {
  return (
    <section className="section page">
      <h1>What I write about</h1>
      <p className="lead">Notes on data engineering, Databricks and building data platforms.</p>
      <ul className="links links-full">
        {getLatestPosts(blogPosts.length).map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              <div>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
              </div>
              <span>
                {formatDate(post.date)}
                <br />
                {post.readTime}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
