import BlogPostCard from "../components/BlogPostCard";
import { blogData } from "../data/blogData";
import { Link } from "react-router-dom";

const Blogs = () => {
  const sortedPosts = [...blogData].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  const recentPosts = sortedPosts.slice(0, 3);

  return (
    <section id="blog" className="bg-gray-800 text-zinc-300 pt-16 md:pt-18">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-7xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-12">
            Latest Insights
          </h2>
          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {recentPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* See More Button */}
        <div className="max-w-4xl mx-auto text-center pt-20">
          <Link to="/Blog" className="btn-green">
            See all of our Blogs
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
