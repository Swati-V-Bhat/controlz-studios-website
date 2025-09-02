import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { blogPosts } from '../data/blogs'
import Footer from '../components/sections/Footer'

const BlogPost = () => {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="pt-24 pb-16 px-5 min-h-screen grid-pattern">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-montserrat text-gray-800 mb-4">Post Not Found</h1>
          <Link 
            to="/blogs"
            className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blogs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <article className="pt-24 pb-16 px-5 grid-pattern font-inter">
        <div className="max-w-4xl mx-auto">
          <Link 
            to="/blogs"
            className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors mb-8 text-lg font-semibold"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Blogs
          </Link>

          <div className="mb-8">
            <h1 className="text-3xl md:text-5xl font-montserrat text-gray-900 mb-4 leading-tight">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-gray-600 mb-6">
              <span>{post.date}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
            <img 
              src={post.image} 
              alt={post.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <div 
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
              <Link 
                to="/blogs"
                className="inline-flex items-center text-gray-700 hover:text-black hover:underline transition-colors"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                More Articles
              </Link>
              
              <div className="flex items-center gap-4">
                <span className="text-gray-600">Share:</span>
                <div className="flex gap-2">
                  <a 
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    Twitter
                  </a>
                  <a 
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1 text-sm border border-gray-300 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </>
  )
}

export default BlogPost