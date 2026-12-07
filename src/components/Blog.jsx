import { Link, NavLink, Outlet, useParams } from 'react-router';

const BLOG_POSTS = [
  {
    slug: 'understanding-nested-routes',
    title: 'Understanding Nested Routes in React',
    date: 'Nov 20, 2026',
    author: 'Alex Rivera',
    summary: 'Learn how parent layouts and the Outlet component keep your UI clean.',
    content:
      'Nested routes allow you to couple URL segments with component hierarchy and data. When the URL changes from /blog to /blog/post-1, the parent BlogLayout stays mounted while only the Outlet swaps its content.',
  },
  {
    slug: 'react-router-best-practices',
    title: '5 React Router Best Practices',
    date: 'Nov 24, 2026',
    author: 'Samira Chen',
    summary: 'Tips for handling 404s, active links, and dynamic URL parameters.',
    content:
      'Always use NavLink for navigation menus so users know which page is active, handle invalid URL parameters gracefully, and prefer URL slugs over raw database IDs for better readability and SEO.',
  },
  {
    slug: 'state-management-2026',
    title: 'Modern State Management Patterns',
    date: 'Nov 28, 2026',
    author: 'Jordan Taylor',
    summary: 'When to use URL state vs. local component state.',
    content:
      'Storing filters, pagination, and active item IDs directly in the URL makes your application shareable, bookmarkable, and compatible with browser back/forward buttons.',
  },
];

export function BlogLayout() {
  return (
    <main className="page-wrap">
      <header className="page-header">
        <div>
          <span className="kicker">Question 20 · Nested Routes &amp; Outlet</span>
          <h1>Editorial Blog</h1>
          <p className="page-lead">
            Persistent sidebar paired with an <code>&lt;Outlet /&gt;</code> rendering index or individual posts.
          </p>
        </div>
      </header>

      <div className="blog-layout">
        <aside className="blog-sidebar">
          <h4>Recent Posts</h4>
          <ul>
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                <NavLink
                  to={`/blog/${post.slug}`}
                  className={({ isActive }) => (isActive ? 'is-active' : '')}
                >
                  {post.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>

        <section className="blog-main">
          <Outlet />
        </section>
      </div>
    </main>
  );
}

export function BlogHome() {
  return (
    <div>
      <h2>Latest Articles</h2>
      {BLOG_POSTS.map((post) => (
        <article key={post.slug} className="blog-post-card">
          <h3>
            <Link to={`/blog/${post.slug}`} className="text-link">
              {post.title}
            </Link>
          </h3>
          <div className="blog-meta">
            {post.date} · By {post.author}
          </div>
          <p>{post.summary}</p>
          <Link to={`/blog/${post.slug}`} className="text-link">
            Read full post →
          </Link>
        </article>
      ))}
    </div>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div>
        <h2>Post not found</h2>
        <p>No article matches &ldquo;{slug}&rdquo;.</p>
        <Link to="/blog" className="text-link">
          ← Back to all posts
        </Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/blog" className="text-link">
        ← Back to all posts
      </Link>
      <h2 style={{ marginTop: '1rem' }}>{post.title}</h2>
      <p className="blog-meta">
        Published on {post.date} by <strong>{post.author}</strong>
      </p>
      <p>{post.content}</p>
    </article>
  );
}
