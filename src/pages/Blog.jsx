// src/pages/Blog.jsx

// 1. IMPORT useNavigate ALONGSIDE THE OTHER HOOKS
import { Link, useParams, useNavigate } from "react-router-dom";
import { blogData } from "../data/blogData";
import { useEffect } from "react";

const Blog = () => {
  const { slug } = useParams();
  const post = blogData.find((blog) => blog.slug === slug);

  // 2. INITIALIZE useNavigate AND DEFINE THE CLICK HANDLER
  // Get the navigate function from React Router
  const navigate = useNavigate();

  // This function will handle clicks inside our blog content
  const handleContentClick = (e) => {
    // Find the closest 'a' tag to where the user clicked
    const target = e.target.closest("a");
    if (!target) return; // If the click wasn't on or inside a link, do nothing

    const href = target.getAttribute("href");

    // Check if the link is internal (starts with '/')
    if (href && href.startsWith("/")) {
      e.preventDefault(); // Stop the browser from doing a full page reload
      navigate(href); // Use React Router to navigate instead
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]); // I also added `slug` here - it's good practice to scroll to top
  // if the user navigates from one blog post to another.

  if (!post) {
    return (
      <div className="bg-gray-800 text-zinc-300 py-16 md:py-18 min-h-screen flex items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-zinc-50">
          Blog Post Not Found
        </h1>
      </div>
    );
  }

  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="relative bg-gray-800 text-zinc-300 min-h-screen overflow-x-hidden">
      <div className="container mx-auto max-w-4xl px-4 md:px-6 pb-10 sm:pb-12 lg:pb-16 pt-22 sm:pt-16 md:pt-24 lg:pt-32 relative">
        {post.image && (
          <img
            src={`/${post.image}`}
            alt={post.title}
            className="w-full h-96 object-cover object-center rounded-lg mb-8 shadow-lg"
          />
        )}

        <h1 className="text-4xl md:text-5xl font-bold text-zinc-50 mb-4 leading-tight">
          {post.title}
        </h1>

        <p className="text-gray-400 text-md mb-8">
          By{" "}
          <span className="font-semibold text-orange-400">{post.author}</span>{" "}
          on {formattedDate}
        </p>

        {/* 3. ATTACH THE onClick EVENT LISTENER TO THE DIV */}
        <div
          className="prose prose-invert lg:prose-xl text-zinc-300 max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
          onClick={handleContentClick}
        ></div>

        <div className="mt-12 text-center">
          <Link to="/Blog" className="btn-green">
            Back to All Blogs
          </Link>
        </div>
      </div>
    </article>
  );
};

export default Blog;
