import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BLOG_POSTS } from '../data/initialData';
import { BlogPost } from '../types';

interface BlogSectionProps {
  posts?: BlogPost[];
  theme: 'dark' | 'light';
  onSelectPost?: (post: BlogPost) => void;
}

export const BlogSection: React.FC<BlogSectionProps> = ({
  posts = BLOG_POSTS,
  onSelectPost
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;

  const totalPages = Math.ceil(posts.length / itemsPerPage);
  const paginatedPosts = posts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section id="blog" className="py-16 sm:py-24 border-t border-gray-100 bg-white text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <span className="inline-block px-4 py-1.5 bg-white border border-[#C5A059] text-black text-[10px] font-black uppercase tracking-widest rounded-full mb-4 shadow-sm">
              Guidance & Knowledge Base
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-black">
              Gulf Career <span className="text-[#C5A059]">Guides & Updates</span>
            </h2>
            <p className="text-sm sm:text-base mt-4 text-gray-700 max-w-2xl font-medium leading-relaxed">
              Essential advice regarding GAMCA medicals, Musaned contracts, and UAE labor laws for Kenyan professionals.
            </p>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-3 rounded-full bg-white border-2 border-gray-100 text-black hover:border-black disabled:opacity-30 transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">
                {currentPage} / {totalPages}
              </div>
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-3 rounded-full bg-white border-2 border-gray-100 text-black hover:border-black disabled:opacity-30 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {paginatedPosts.map((post) => (
            <article
              key={post.id}
              onClick={() => onSelectPost && onSelectPost(post)}
              className="group rounded-3xl border-2 border-gray-50 bg-white hover:border-[#C5A059] hover:shadow-2xl transition-all duration-500 overflow-hidden flex flex-col justify-between cursor-pointer shadow-sm"
            >
              <div>
                <div className="relative h-56 w-full overflow-hidden bg-gray-50">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-[10px] font-black uppercase bg-black text-[#C5A059] border border-[#C5A059]/40 shadow-xl">
                    {post.category}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-4 text-[10px] text-gray-400 font-black uppercase tracking-widest">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-[#C5A059]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-xl font-black text-black group-hover:text-[#C5A059] transition-colors leading-tight uppercase tracking-tight line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-xs text-gray-600 font-medium leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-8 pt-0 flex items-center justify-between border-t border-gray-50 mt-6 pt-6">
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                  By {post.author}
                </span>
                <span className="text-[10px] font-black text-[#C5A059] group-hover:translate-x-1 transition-transform flex items-center gap-1.5 uppercase tracking-widest">
                  Full Guide <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
