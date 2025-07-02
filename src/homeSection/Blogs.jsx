import BlogPostCard from "../components/BlogPostCard";
import { blogData } from "../data/blogData";
import { Link } from "react-router-dom";

const Blogs = () => {
  const sortedPosts = [...blogData].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );
  const recentPosts = sortedPosts.slice(0, 3);

  return (
    <section id="blog" className="bg-gray-800 text-zinc-300 py-16 md:py-18">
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

        {/* Newsletter section */}
        <div className="mt-20 text-center">
          <h2 className="text-3xl font-bold text-zinc-50 mb-4">
            Stay Up-to-Date!
          </h2>
          <p className="text-zinc-400 mb-6">
            Subscribe to our newsletter for the latest insights and updates.
          </p>
          {/* Formspree Newsletter Form */}
          <form
            action={import.meta.env.VITE_FORMSPREE_NEWS_LETTER}
            method="POST"
            className="max-w-md mx-auto flex"
          >
            <input
              type="email"
              name="email" // <-- Important: Formspree reads the 'name' attribute
              placeholder="Your email address"
              className="flex-grow p-3 rounded-l-md bg-gray-700 border border-gray-600 text-zinc-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
              required // Makes the email field mandatory
            />
            {/* Optional: Add a honeypot field for basic spam protection */}
            <input type="text" name="_gotcha" style={{ display: "none" }} />

            <button
              type="submit"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-r-md transition duration-300"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
