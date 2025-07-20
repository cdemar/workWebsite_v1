import { Link } from "react-router-dom";

const BlogPostCard = ({ post }) => {
  // Format the date for better readability
  const formattedDate = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="bg-gray-700 rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-transform duration-300 ease-in-out h-full flex flex-col">
      {/* Blog Post Image */}
      {post.image && (
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover object-center"
        />
      )}

      <Link to={`/blog/${post.slug}`} className="p-6 flex flex-col flex-grow">
        {/* Post Title */}
        <h3 className="text-2xl font-bold text-zinc-100 mb-2">{post.title}</h3>

        {/* Publication Date */}
        <p className="text-gray-400 text-sm mb-3">{formattedDate}</p>

        {/* Post Excerpt */}
        <p className="text-zinc-300 text-base leading-relaxed mb-4 flex-grow">
          {post.excerpt}
        </p>

        <p className="text-orange-400 hover:text-orange-600 font-semibold text-xl mt-auto inline-block">
          Read More
        </p>
      </Link>
    </div>
  );
};

export default BlogPostCard;
