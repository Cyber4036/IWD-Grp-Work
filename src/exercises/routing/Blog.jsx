import {
  Link,
  NavLink,
  Outlet,
  useParams,
} from 'react-router';

// 1. Mock Blog Data
const BLOG_POSTS = [
  {
    slug: 'understanding-nested-routes',
    title: 'Understanding Nested Routes in React',
    date: 'Nov 20, 2026',
    author: 'Alex Rivera',
    summary: 'Learn how parent layouts and the Outlet component keep your UI clean.',
    content: 'Nested routes allow you to couple URL segments with component hierarchy and data. When the URL changes from /blog to /blog/post-1, the parent BlogLayout stays mounted while only the Outlet swaps its content.'
  },
  {
    slug: 'react-router-best-practices',
    title: '5 React Router Best Practices',
    date: 'Nov 24, 2026',
    author: 'Samira Chen',
    summary: 'Tips for handling 404s, active links, and dynamic URL parameters.',
    content: 'Always use NavLink for navigation menus so users know which page is active, handle invalid URL parameters gracefully, and prefer URL slugs over raw database IDs for better readability and SEO.'
  },
  {
    slug: 'state-management-2026',
    title: 'Modern State Management Patterns',
    date: 'Nov 28, 2026',
    author: 'Jordan Taylor',
    summary: 'When to use URL state vs. local component state.',
    content: 'Storing filters, pagination, and active item IDs directly in the URL makes your application shareable, bookmarkable, and compatible with browser back/forward buttons.'
  }
];

export function BlogLayout() {
  return (
    <div>
      {/* Two-Column Layout: Persistent Sidebar + Dynamic Outlet */}
      <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
        
        {/* Sidebar Navigation (Always visible) */}
        <aside style={{ width: '240px', flexShrink: 0, background: '#f8f9fa', padding: '16px', borderRadius: '8px' }}>
          <h4 style={{ marginTop: 0 }}>Recent Posts</h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {BLOG_POSTS.map((post) => (
              <li key={post.slug}>
                {/* NavLink automatically highlights the currently active post */}
                <NavLink
                  to={`/routing/blog/${post.slug}`}
                  style={({ isActive }) => ({
                    textDecoration: 'none',
                    fontSize: '14px',
                    fontWeight: isActive ? 'bold' : 'normal',
                    color: isActive ? '#0066cc' : '#333'
                  })}
                >
                  {post.title}
                </NavLink>
              </li>
            ))}
          </ul>
        </aside>

        {/* Main Content Area: Child routes render right here */}
        <main style={{ flex: 1 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

// Rendered at "/blog"
export function BlogHome() {
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Latest Articles</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {BLOG_POSTS.map((post) => (
          <article key={post.slug} style={{ borderBottom: '1px solid #eee', paddingBottom: '16px' }}>
            <h3 style={{ margin: '0 0 6px 0' }}>
              <Link to={`/routing/blog/${post.slug}`} style={{ color: '#0066cc', textDecoration: 'none' }}>
                {post.title}
              </Link>
            </h3>
            <small style={{ color: '#777' }}>
              {post.date} · By {post.author}
            </small>
            <p style={{ color: '#444', lineHeight: '1.5' }}>{post.summary}</p>
            <Link to={`/routing/blog/${post.slug}`} style={{ fontSize: '14px', fontWeight: 'bold', color: '#0066cc' }}>
              Read full post →
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}

// Rendered at "/blog/:slug"
export function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div>
        <h2>Post not found</h2>
        <p>No article matches "{slug}".</p>
        <Link to="/routing/blog">← Back to all posts</Link>
      </div>
    );
  }

  return (
    <article>
      <Link to="/routing/blog" style={{ fontSize: '14px', color: '#0066cc', textDecoration: 'none' }}>
        ← Back to all posts
      </Link>
      <h2 style={{ marginTop: '12px', marginBottom: '6px' }}>{post.title}</h2>
      <div style={{ color: '#777', fontSize: '14px', marginBottom: '20px' }}>
        Published on {post.date} by <strong>{post.author}</strong>
      </div>
      <p style={{ lineHeight: '1.7', fontSize: '16px', color: '#222' }}>{post.content}</p>
    </article>
  );
}