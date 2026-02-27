import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&display=swap');

  .blog-page {
    
    font-family: 'Playfair Display', serif;
    
    margin-top: 100px;
    color: #1a1a2e;
    background: #F8FAFC;
    
  }

  .blog-h1 {
  font-family: 'Playfair Display', serif;
  text-align: center;
  font-size: 32px;
  font-weight: 700;
  
}
  .blog-p{
    text-align: center;
    font-size: 16px;
    color: #555;
  }


    

  /* ── Filter Bar ── */
  .blog-filter-bar {
  
    margin-top: 80px;
    padding: 28px 0;
    display: flex;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .filter-btn {
    padding: 10px 22px;
    border-radius: 999px;
    border: 1.5px solid #c5d0e8;
    background: #fff;
    color: #444;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'Inter', sans-serif;
  }
  .filter-btn:hover {
    border-color: #3b5bdb;
    color: #3b5bdb;
  }
  .filter-btn.active {
    background: #3b5bdb;
    color: #fff;
    border-color: #3b5bdb;
  }

  /* ── Main Layout ── */
  .blog-main {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 24px;
    display: grid;
    grid-template-columns: 1fr 300px;
    gap: 48px;
  }

  /* ── Articles ── */
  .articles-count {
    font-size: 14px;
    color: #666;
    margin-bottom: 24px;
  }
  .articles-count span {
    font-weight: 700;
    color: #1a1a2e;
  }

  .articles-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
  }

  /* ── Card ── */
  .article-card {
    background: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 2px 12px rgba(0,0,0,0.07);
    transition: box-shadow 0.25s, transform 0.25s;
    cursor: pointer;
    display: flex;
    flex-direction: column;
  }
  .article-card:hover {
    box-shadow: 0 8px 32px rgba(59,91,219,0.15);
    transform: translateY(-4px);
  }

  .card-img-wrap {
    position: relative;
    height: 190px;
    overflow: hidden;
  }
  .card-img-wrap img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s;
  }
  .article-card:hover .card-img-wrap img {
    transform: scale(1.05);
  }

  .card-tag {
    position: absolute;
    top: 14px;
    left: 14px;
    padding: 4px 12px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    color: #fff;
  }
  .tag-interview   { background: #3b5bdb; }
  .tag-it-support  { background: #0ca678; }
  .tag-coding      { background: #f76707; }
  .tag-career      { background: #ae3ec9; }

  .card-body {
    padding: 20px;
    display: flex;
    flex-direction: column;
    flex: 1;
  }
  .card-meta {
    display: flex;
    gap: 16px;
    font-size: 12.5px;
    color: #888;
    margin-bottom: 10px;
  }
  .card-meta span {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  .card-title {
    font-family: 'Sora', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0 0 10px;
    line-height: 1.4;
  }
  .card-excerpt {
    font-size: 13.5px;
    color: #666;
    line-height: 1.6;
    margin: 0 0 16px;
    flex: 1;
  }
  .card-readmore {
    font-size: 13.5px;
    font-weight: 600;
    color: #3b5bdb;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    gap: 4px;
    margin-top: auto;
  }
  .card-readmore:hover { text-decoration: underline; }

  /* ── Pagination ── */
  .pagination {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 40px;
  }
  .page-btn {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    border: 1.5px solid #dde3f0;
    background: #fff;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
    font-family: 'Inter', sans-serif;
    color: #444;
  }
  .page-btn:hover { border-color: #3b5bdb; color: #3b5bdb; }
  .page-btn.active { background: #3b5bdb; color: #fff; border-color: #3b5bdb; }
  .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

  /* ── Sidebar ── */
  .blog-sidebar {
    display: flex;
    flex-direction: column;
    gap: 36px;
  }

  .sidebar-section h3 {
    font-family: 'Sora', sans-serif;
    font-size: 16px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0 0 16px;
  }

  /* Search */
  .search-wrap {
    position: relative;
  }
  .search-wrap input {
    width: 100%;
    padding: 10px 16px 10px 40px;
    border: 1.5px solid #dde3f0;
    border-radius: 10px;
    font-size: 14px;
    font-family: 'Inter', sans-serif;
    outline: none;
    transition: border 0.2s;
    box-sizing: border-box;
    color: #333;
  }
  .search-wrap input:focus { border-color: #3b5bdb; }
  .search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #aaa;
    font-size: 16px;
  }

  /* Recent Posts */
  .recent-post {
    display: flex;
    gap: 12px;
    align-items: flex-start;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
  }
  .recent-post:last-child { border-bottom: none; }
  .recent-post-thumb {
    width: 48px;
    height: 48px;
    border-radius: 8px;
    overflow: hidden;
    flex-shrink: 0;
    background: #e8eef8;
  }
  .recent-post-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .recent-post-info h4 {
    font-size: 13.5px;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0 0 4px;
    line-height: 1.4;
  }
  .recent-post-info span {
    font-size: 12px;
    color: #999;
  }

  /* Popular Categories */
  .category-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid #f0f0f0;
    cursor: pointer;
    transition: color 0.2s;
  }
  .category-row:last-child { border-bottom: none; }
  .category-row:hover .cat-name { color: #3b5bdb; }
  .cat-name {
    font-size: 14px;
    color: #444;
    font-weight: 500;
    transition: color 0.2s;
  }
  .cat-count {
    padding: 2px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
    color: #fff;
  }
  .cat-blue   { background: #3b5bdb; }
  .cat-green  { background: #0ca678; }
  .cat-orange { background: #f76707; }
  .cat-purple { background: #ae3ec9; }

  /* ── CTA Section ── */
  .blog-cta {
    background: linear-gradient(135deg, #3b5bdb 0%, #4c6ef5 60%, #7048e8 100%);
    padding: 80px 24px;
    text-align: center;
    color: #fff;
  }
  .cta-rocket {
    font-size: 48px;
    margin-bottom: 16px;
  }
  .blog-cta h2 {
    font-family: 'Sora', sans-serif;
    font-size: 38px;
    font-weight: 800;
    margin: 0 0 16px;
    line-height: 1.2;
  }
  .blog-cta p {
    font-size: 16px;
    color: rgba(255,255,255,0.85);
    max-width: 520px;
    margin: 0 auto 32px;
    line-height: 1.6;
  }
  .cta-buttons {
    display: flex;
    gap: 16px;
    justify-content: center;
    flex-wrap: wrap;
    margin-bottom: 48px;
  }
  .cta-btn-outline {
    padding: 14px 28px;
    border: 2px solid rgba(255,255,255,0.7);
    border-radius: 10px;
    background: transparent;
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: background 0.2s;
  }
  .cta-btn-outline:hover { background: rgba(255,255,255,0.1); }
  .cta-btn-solid {
    padding: 14px 28px;
    border: 2px solid rgba(255,255,255,0.9);
    border-radius: 10px;
    background: rgba(255,255,255,0.18);
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    font-family: 'Inter', sans-serif;
    transition: background 0.2s;
  }
  .cta-btn-solid:hover { background: rgba(255,255,255,0.28); }
  .cta-stats {
    display: flex;
    gap: 48px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .cta-stat h3 {
    font-family: 'Sora', sans-serif;
    font-size: 28px;
    font-weight: 800;
    margin: 0 0 4px;
  }
  .cta-stat p {
    font-size: 13px;
    color: rgba(255,255,255,0.75);
    margin: 0;
  }

  @media (max-width: 900px) {
    .blog-main { grid-template-columns: 1fr; }
    .blog-sidebar { display: none; }
  }
  @media (max-width: 600px) {
    .articles-grid { grid-template-columns: 1fr; }
    .blog-cta h2 { font-size: 28px; }
  }
`;

const CATEGORIES = ["All", "Interview Questions", "IT Support Tips", "Coding Practice", "Career Guidance"];

const TAG_CLASS = {
  "Interview Questions": "tag-interview",
  "IT Support Tips": "tag-it-support",
  "Coding Practice": "tag-coding",
  "Career Guidance": "tag-career",
};

const ARTICLES = [
  {
    id: 1, category: "Interview Questions",
    date: "Feb 20, 2026", readTime: "8 min read",
    title: "Top 50 JavaScript Interview Questions for 2026",
    excerpt: "Ace your next frontend interview with these must-know JS questions covering closures, async/await, event loop, and modern ES6+ features.",
    img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&q=80",
  },
  {
    id: 2, category: "IT Support Tips",
    date: "Feb 18, 2026", readTime: "6 min read",
    title: "How to Troubleshoot Network Connectivity Issues Like a Pro",
    excerpt: "A step-by-step guide for IT support professionals to diagnose and resolve the most common network problems quickly and efficiently.",
    img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&q=80",
  },
  {
    id: 3, category: "Career Guidance",
    date: "Feb 17, 2026", readTime: "5 min read",
    title: "Python for Automation: Beginner Projects",
    excerpt: "Kickstart your Python journey with hands-on automation projects that demonstrate real-world skills to future employers.",
    img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80",
  },
  {
    id: 4, category: "IT Support Tips",
    date: "Feb 19, 2026", readTime: "7 min read",
    title: "Cloud vs On-Premise: What Companies Prefer",
    excerpt: "Understand the trade-offs companies weigh when choosing between cloud infrastructure and on-premise solutions in 2026.",
    img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=600&q=80",
  },
  {
    id: 5, category: "Coding Practice",
    date: "Feb 15, 2026", readTime: "10 min read",
    title: "LeetCode Patterns Every Developer Should Know",
    excerpt: "Stop grinding random problems. Master these 10 coding patterns and solve hundreds of LeetCode questions with confidence.",
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&q=80",
  },
  {
    id: 6, category: "Career Guidance",
    date: "Feb 12, 2026", readTime: "7 min read",
    title: "How to Write a Tech Resume That Gets Callbacks",
    excerpt: "Recruiters spend 6 seconds on a resume. Here's how to make yours stand out with the right format, keywords, and project highlights.",
    img: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&q=80",
  },
];

const RECENT_POSTS = [
  { title: "Python for Automation: Beginner Projects", date: "Feb 22, 2026", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=100&q=70" },
  { title: "Cloud vs On-Premise: What Companies Prefer", date: "Feb 19, 2026", img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=100&q=70" },
  { title: "Salary Negotiation Tips for Fresh Grads", date: "Feb 17, 2026", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=100&q=70" },
  { title: "Docker Basics Every DevOps Engineer Needs", date: "Feb 14, 2026", img: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=100&q=70" },
];

const POP_CATS = [
  { name: "Interview Questions", count: 24, cls: "cat-blue" },
  { name: "IT Support Tips", count: 18, cls: "cat-green" },
  { name: "Coding Practice", count: 31, cls: "cat-orange" },
  { name: "Career Guidance", count: 15, cls: "cat-purple" },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const ARTICLES_PER_PAGE = 6;

  const filtered = ARTICLES.filter(a => {
    const matchCat = activeCategory === "All" || a.category === activeCategory;
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / ARTICLES_PER_PAGE));
  const paginated = filtered.slice((currentPage - 1) * ARTICLES_PER_PAGE, currentPage * ARTICLES_PER_PAGE);

  const handleFilter = (cat) => {
    setActiveCategory(cat);
    setCurrentPage(1);
  };

  return (
    <div className="blog-page">
      <style>{styles}</style>


      <h1 className="blog-h1">Learn, Grow & Stay Ahead in Tech</h1>
      <p className="blog-p">Explore expert articles on coding, IT support, career tips, and interview prep — all crafted to help you land your next tech role.</p>

      {/* Filter Bar */}
      <div className="blog-filter-bar">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`filter-btn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => handleFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Content */}
      <div className="blog-main">
        {/* Articles */}
        <div>
          <p className="articles-count">
            Showing <span>{filtered.length}</span> article{filtered.length !== 1 ? "s" : ""}
          </p>

          <div className="articles-grid">
            {paginated.map(article => (
              <div className="article-card" key={article.id}>
                <div className="card-img-wrap">
                  <img src={article.img} alt={article.title} />
                  <span className={`card-tag ${TAG_CLASS[article.category]}`}>
                    {article.category}
                  </span>
                </div>
                <div className="card-body">
                  <div className="card-meta">
                    <span>📅 {article.date}</span>
                    <span>🕐 {article.readTime}</span>
                  </div>
                  <h3 className="card-title">{article.title}</h3>
                  <p className="card-excerpt">{article.excerpt}</p>
                  <a className="card-readmore" href="#">Read More →</a>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button className="page-btn" disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  className={`page-btn ${currentPage === i + 1 ? "active" : ""}`}
                  onClick={() => setCurrentPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button className="page-btn" disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>›</button>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <aside className="blog-sidebar">
          {/* Search */}
          <div className="sidebar-section">
            <h3>Search Articles</h3>
            <div className="search-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search articles..."
                value={search}
                onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
              />
            </div>
          </div>

          {/* Recent Posts */}
          <div className="sidebar-section">
            <h3>Recent Posts</h3>
            {RECENT_POSTS.map((post, i) => (
              <div className="recent-post" key={i}>
                <div className="recent-post-thumb">
                  <img src={post.img} alt={post.title} />
                </div>
                <div className="recent-post-info">
                  <h4>{post.title}</h4>
                  <span>{post.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Popular Categories */}
          <div className="sidebar-section">
            <h3>Popular Categories</h3>
            {POP_CATS.map((cat, i) => (
              <div className="category-row" key={i} onClick={() => handleFilter(cat.name)}>
                <span className="cat-name">{cat.name}</span>
                <span className={`cat-count ${cat.cls}`}>{cat.count}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* CTA Section */}
      <div className="blog-cta">
        <div className="cta-rocket">🚀</div>
        <h2>Ready to Launch Your Tech Career?</h2>
        <p>Join 5,000+ alumni who transformed their careers with ElevateIT. Expert mentors, placement support, and industry-aligned curriculum await you.</p>
        <div className="cta-buttons">
          <button className="cta-btn-outline">Explore Courses →</button>
          <button className="cta-btn-solid">Book Free Demo</button>
        </div>
        <div className="cta-stats">
          <div className="cta-stat"><h3>5,000+</h3><p>Students Placed</p></div>
          <div className="cta-stat"><h3>98%</h3><p>Placement Rate</p></div>
          <div className="cta-stat"><h3>120+</h3><p>Hiring Partners</p></div>
        </div>
      </div>
    </div>
  );
}