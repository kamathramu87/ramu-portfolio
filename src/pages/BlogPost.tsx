import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import remarkGfm from 'remark-gfm';
import { blogPosts, getBlogPost, getLatestPosts } from '../data/blog';
import { formatDate } from '../formatDate';

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button type="button" onClick={handleCopy} className="copy">
      {copied ? 'Copied' : 'Copy'}
    </button>
  );
}

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPost(slug) : undefined;

  if (!post) {
    return (
      <section className="section page">
        <h1>Post not found</h1>
        <p className="lead">This article doesn’t exist or has moved.</p>
        <div className="actions">
          <Link to="/blog" className="btn">All articles</Link>
        </div>
      </section>
    );
  }

  const morePosts = getLatestPosts(blogPosts.length).filter((p) => p.slug !== slug).slice(0, 3);
  // Posts start with their own title as a markdown heading, which the page already shows.
  const body = post.content.replace(/^# .*\n+/, '');

  return (
    <>
      <article className="section page post">
        <Link to="/blog" className="back">All articles</Link>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <p className="meta">
          Ramu Kamath, {formatDate(post.date)}. {post.readTime}.
        </p>
        <ul className="tags" aria-label="Topics">
          {post.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <div className="prose">
          <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            components={{
              pre({ children }) {
                return <>{children}</>;
              },
              table({ children }) {
                return <div className="table-scroll"><table>{children}</table></div>;
              },
              code({ className, children }) {
                const match = /language-(\w+)/.exec(className || '');
                const code = String(children).replace(/\n$/, '');
                const isBlock = code.includes('\n') || match;
                if (isBlock) {
                  return (
                    <div className="code-block">
                      <SyntaxHighlighter
                        style={oneLight}
                        language={match ? match[1] : 'text'}
                        PreTag="div"
                        customStyle={{ margin: 0, padding: '24px 26px' }}
                      >
                        {code}
                      </SyntaxHighlighter>
                      <CopyButton code={code} />
                    </div>
                  );
                }
                return <code className={className}>{children}</code>;
              },
            }}
          >
            {body}
          </ReactMarkdown>
        </div>
      </article>

      {morePosts.length > 0 && (
        <section className="section post">
          <h2>More articles</h2>
          <ul className="links">
            {morePosts.map((p) => (
              <li key={p.slug}>
                <Link to={`/blog/${p.slug}`}>
                  <h3>{p.shortTitle ?? p.title}</h3>
                  <span>{p.readTime}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
