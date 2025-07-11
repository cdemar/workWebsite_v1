import { useEffect } from "react";
import BlogPostCard from "../components/BlogPostCard";
import Title from "../components/Title";
import { blogData } from "../data/blogData";

const BlogPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sort posts by date from newest to oldest
  const sortedPosts = [...blogData].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  );

  return (
    <div className="relative bg-gray-800 text-zinc-300 min-h-screen overflow-x-hidden">
      <Title title="Our Blogs" />
      <div className="container mx-auto pb-10 sm:pb-12 lg:pb-16 pt-22 sm:pt-16 md:pt-24 lg:pt-32 relative">
        <div className="max-w-4xl mx-auto text-center mb-16 md:mb-20">
          <h1 className="text-4xl md:text-5xl font-bold text-orange-400 mb-4">
            Byte-Sized Content
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold text-zinc-50 mb-6">
            Big Ideas in Small Packages
          </h3>
          <p className="text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto">
            Get straight to the good stuff with fast, focused tutorials, clever
            Python snippets, and clear-cut AI explainers—built for curious minds
            short on time.
          </p>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
            {sortedPosts.map((post) => (
              <BlogPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
