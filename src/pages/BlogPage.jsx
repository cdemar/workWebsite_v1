import BlogPostCard from "../components/BlogPostCard";
import { blogData } from "../data/blogData"; // Import your blog data

const BlogPage = () => {
  // Sort posts by date from newest to oldest
  const sortedPosts = [...blogData].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  return (
    <div className="relative bg-gray-800 text-zinc-300 min-h-screen overflow-x-hidden">
      <div className="container mx-auto pb-10 sm:pb-12 lg:pb-16 pt-22 sm:pt-16 md:pt-24 lg:pt-32 relative ">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-400 mb-4">
            Byte-Sized Content
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold text-zinc-50 mb-6">
            Learn in Minutes with Micro-Tutorials & Tips
          </h3>
          <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Dive into weekly micro-tutorials, 5-line Python scripts, Tailwind
            CSS tips, and 100-word AI explainers—perfect for busy pros and
            aspiring devs looking to learn something new in a flash.
          </p>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {sortedPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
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
    </div>
  );
};

export default BlogPage;
