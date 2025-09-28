import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useInView } from 'react-intersection-observer';

// --- Detailed Post Content ---
// This object holds the detailed JSX content for each blog post.
const postContents = {
  1: (
    <>
      <p className="lead text-lg text-gray-700 mb-6">The Lagos real estate market is in a constant state of flux. As we look towards 2025, investors, homeowners, and prospective buyers are all asking the same pivotal question: will property prices rise or fall? This deep dive analyzes key economic indicators, government policies, and demographic shifts to provide a comprehensive forecast.</p>
      <p className="mb-6">We'll examine the impact of recent infrastructure projects, such as the new Lekki-Epe International Airport and the ongoing development of the Blue Line Rail, on property valuation in adjacent corridors. Furthermore, we'll discuss inflationary pressures and their potential effect on building material costs and, consequently, housing prices. Expert opinions from leading Lagos-based real estate analysts will be featured to offer a multi-faceted perspective.</p>
      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 font-serif">Factors Pointing Towards Growth</h2>
      <ul className="list-disc list-inside space-y-2 mb-6 pl-4">
        <li><strong>Population Growth:</strong> Lagos remains a magnet for individuals seeking economic opportunities, driving consistent demand for housing.</li>
        <li><strong>Infrastructure Development:</strong> Major transport and utility projects are making previously underdeveloped areas more attractive and accessible.</li>
        <li><strong>Foreign Investment:</strong> A renewed interest from diaspora and foreign investors is injecting significant capital into the luxury property market.</li>
      </ul>
      <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4 font-serif">Potential Market Coolants</h2>
      <p>Conversely, we must consider potential headwinds. Regulatory changes in land use and property taxation could introduce uncertainty. A global economic slowdown could also temper the enthusiasm of foreign investors. This report weighs these competing factors to give you the clearest possible picture of what to expect in the 2025 Lagos housing market.</p>
    </>
  ),
  2: <p>Content for "Top Neighborhoods for Investment in Lagos: Data-Driven Analysis". This post would include charts, heat maps of property value appreciation, and a breakdown of rental yields in areas like Ikoyi, Victoria Island, Ikeja GRA, and emerging hotspots.</p>,
  3: <p>Content for "10 Steps to Prepare Your Home for Sale: A Seller’s Checklist". This would be a practical, step-by-step guide covering everything from decluttering and minor repairs to professional staging and photography to maximize a property's market appeal.</p>,
  4: <p>Content for "First-Time Homebuyer Mistakes to Avoid in a Competitive Market". This guide would offer advice on getting pre-approved for a mortgage, understanding hidden costs, and making a competitive offer without overpaying.</p>,
  5: <p>Content for "Why Lekki Phase 1 Is the Hottest Spot for Families in 2025". This neighborhood spotlight would highlight schools, recreational facilities, security, and community life that make Lekki Phase 1 an ideal location for raising a family in Lagos.</p>,
  6: <p>Content for "Hidden Gems: Affordable Areas with High Growth Potential in Lagos". This article would look beyond the prime locations to uncover areas like Epe, Ibeju-Lekki, and parts of the mainland that offer significant long-term investment potential.</p>,
  7: <p>Content for "Budget-Friendly Kitchen Remodels That Increase Home Value". This visual guide would showcase before-and-after photos and provide tips on cost-effective upgrades like painting cabinets, updating hardware, and installing modern backsplashes.</p>,
  8: <p>Content for "Seasonal Home Maintenance Checklist for Fall/Winter". A practical checklist to help homeowners prepare their properties for the rainy season, focusing on roofing, drainage, and preventing dampness.</p>,
  9: <p>Content for "Navigating Mortgages: Fixed vs. Adjustable Rates in 2025". An in-depth financial guide explaining the pros and cons of different mortgage products available in the Nigerian market, helping buyers make an informed decision.</p>,
  10: <p>Content for "Tax Deductions Every Homeowner Should Know About". This article would demystify property-related taxes and highlight potential deductions and reliefs available to homeowners in Lagos State.</p>,
  11: <p>Content for "Client Success Story: From Renter to Dream Home Owner". A narrative-driven post telling the inspiring story of a client's journey to homeownership, highlighting the challenges they overcame and the role our agency played in their success.</p>,
  12: <p>Content for "Relocating to Lagos: What Out-of-Towners Need to Know". A comprehensive guide for individuals and families moving to Lagos, covering topics like finding accommodation, navigating traffic, and understanding the city's unique culture.</p>,
};

// --- Reusable Components ---
const SocialIcon = ({ href, children }) => (
  <a href={href} className="text-gray-500 hover:text-gray-800 transition-colors">
    <span className="sr-only">{href}</span>
    {children}
  </a>
);

const HeroSlider = ({ posts, navLinks, onPostSelect }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const timeoutRef = useRef(null);

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () => setCurrentIndex((prevIndex) => (prevIndex + 1) % posts.length),
      5000
    );
    return () => resetTimeout();
  }, [currentIndex, posts.length]);

  const goToNext = () => setCurrentIndex((currentIndex + 1) % posts.length);
  const goToPrev = () => setCurrentIndex((currentIndex - 1 + posts.length) % posts.length);

  if (!posts || posts.length === 0) return null;

  const currentPost = posts[currentIndex];

  return (
    <header className="relative h-screen shadow-lg overflow-hidden text-white">
      {posts.map((post, index) => (
        <div
          key={post.id}
          className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
        >
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col">
        <div className="w-full">
          <nav className="max-w-7xl mx-auto flex justify-between items-center px-2 md:px-4 py-4 md:py-6">
            <a href="#" className="text-2xl font-bold font-serif">ZenNest</a>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map(link => (
                <a key={link.name} href={link.href} className="relative group flex items-center space-x-2 text-sm font-semibold transition-colors">
                  {link.icon}
                  <span>{link.name}</span>
                  <span className="absolute bottom-[-4px] left-0 block w-full h-[2px] bg-white transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span>
                </a>
              ))}
              <div className="relative">
                <button onClick={() => setIsProfileOpen(!isProfileOpen)} className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                </button>
                {isProfileOpen && (
                  <div className="absolute top-full right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-xl py-1 z-20">
                    <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Sign In</a>
                    <a href="#" className="block px-4 py-2 text-sm hover:bg-gray-100">Sign Up</a>
                  </div>
                )}
              </div>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md bg-white/20 hover:bg-white/30">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
              </button>
            </div>
          </nav>
        </div>

        {isMenuOpen && (
          <div className="block md:hidden absolute top-24 right-6 w-56 bg-white text-gray-800 rounded-lg shadow-xl p-4 z-20">
            {navLinks.map(link => (
              <a key={link.name} href={link.href} className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-md">
                {link.icon}
                <span>{link.name}</span>
              </a>
            ))}
            <div className="border-t border-gray-200 mt-2 pt-2">
              <a href="#" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                <span>Sign In</span>
              </a>
              <a href="#" className="flex items-center space-x-3 p-2 hover:bg-gray-100 rounded-md">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="17" y1="11" x2="23" y2="11"/></svg>
                <span>Sign Up</span>
              </a>
            </div>
          </div>
        )}

        <div className="mt-auto w-full">
          <div className="max-w-7xl mx-auto p-6 md:p-10">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">{currentPost.category}</p>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold my-4 leading-tight font-serif">{currentPost.title}</h1>
              <button onClick={() => onPostSelect(currentPost)} className="mt-4 text-white font-bold py-3 text-lg relative group">
                Read Article
                <span className="absolute bottom-0 left-0 block w-full h-[2px] bg-white transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span>
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 right-10 flex items-center space-x-3">
          <button onClick={goToPrev} className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
          </button>
          <button onClick={goToNext} className="p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
          </button>
        </div>
      </div>
    </header>
  );
};

const PostCard = ({ post, onClick, layout = 'default' }) => {
  const readTime = Math.ceil(post.title.length / 20) + ' min read';

  // Featured Layout
  if (layout === 'featured') {
    return (
      <div className="cursor-pointer group" onClick={onClick}>
        <div className="relative h-96 overflow-hidden rounded-lg">
          <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 p-8 text-white">
            <span className={`mb-2 inline-block px-2 py-1 text-xs font-bold uppercase rounded ${post.type === 'quick' ? 'bg-blue-100 text-blue-800' : post.type === 'deep' ? 'bg-indigo-100 text-indigo-800' : 'bg-blue-100 text-blue-800'}`}>
              {post.category}
            </span>
            <h2 className="text-4xl font-bold font-serif leading-tight">{post.title}</h2>
            <p className="mt-2 text-sm">{post.date} • {readTime}</p>
          </div>
        </div>
      </div>
    );
  }
  
  // Secondary Layout
  if (layout === 'secondary') {
    return (
        <div className="cursor-pointer group" onClick={onClick}>
            <div className="overflow-hidden rounded-lg h-56 mb-4">
                <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
            </div>
            <p className="text-xs font-medium text-blue-600 mb-2 uppercase tracking-wide">{post.category}</p>
            <h3 className="text-xl font-bold font-serif text-gray-900 mb-2 line-clamp-3 relative inline-block group/title">
              <span>{post.title}</span>
              <span className="absolute bottom-[-2px] left-0 block w-full h-[2px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover/title:scale-x-100"></span>
            </h3>
            <p className="text-xs text-gray-500 mt-2">{post.date} • {readTime}</p>
             <div className="mt-3 text-sm font-semibold text-blue-600 relative inline-block group/readmore">
                <span>Read More &rarr;</span>
                <span className="absolute bottom-[-2px] left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover/readmore:scale-x-100"></span>
            </div>
        </div>
    )
  }

  // Default Card
  return (
    <div className="cursor-pointer group" onClick={onClick}>
      <div className="relative h-48 overflow-hidden rounded-lg">
        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="pt-4">
        <p className="text-xs font-medium text-blue-600 mb-2 uppercase tracking-wide">{post.category}</p>
        <h3 className="text-lg font-semibold font-serif text-gray-900 mb-2 line-clamp-2 relative inline-block group/title">
          <span>{post.title}</span>
          <span className="absolute bottom-[-2px] left-0 block w-full h-[2px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover/title:scale-x-100"></span>
        </h3>
        <p className="text-xs text-gray-500">{post.date} • {readTime}</p>
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">{post.content?.props?.children?.[0]?.props?.children}</p>
         <div className="mt-3 text-sm font-semibold text-blue-600 relative inline-block group/readmore">
            <span>Read More &rarr;</span>
            <span className="absolute bottom-[-2px] left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover/readmore:scale-x-100"></span>
        </div>
      </div>
    </div>
  );
};

const CarouselPostCard = ({ post, onClick }) => {
  const readTime = Math.ceil(post.title.length / 20) + ' min read';
  return (
    <div
      className="cursor-pointer group h-full"
      onClick={onClick}
    >
      <div className="relative h-48 overflow-hidden rounded-lg">
        <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="pt-4">
        <p className="text-xs font-medium text-blue-600 mb-2 uppercase tracking-wide">{post.category}</p>
        <h3 className="text-lg font-semibold font-serif text-gray-900 mb-2 line-clamp-2 relative inline-block group/title">
          <span>{post.title}</span>
          <span className="absolute bottom-[-2px] left-0 block w-full h-[2px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover/title:scale-x-100"></span>
        </h3>
        <p className="text-xs text-gray-500">{post.date} • {readTime}</p>
      </div>
    </div>
  );
};


// Updated MainContent Component
const MainContent = ({ onPostSelect, loading, allPosts, postsByCategory, popularPosts }) => {
  const [page, setPage] = useState(1);
  const { ref, inView } = useInView({ threshold: 0.1 });
  const pageSize = 10; // Adjusted for magazine layout

  useEffect(() => {
    if (inView && !loading) {
      setPage(currentPage => {
        const hasMore = allPosts.length > currentPage * pageSize;
        return hasMore ? currentPage + 1 : currentPage;
      });
    }
  }, [inView, loading, allPosts.length]);

  const displayedPosts = useMemo(() => {
    return allPosts.slice(0, page * pageSize);
  }, [allPosts, page]);


  if (loading && displayedPosts.length === 0) { 
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 animate-pulse">
          <div className="lg:col-span-3 space-y-12">
            <div className="h-96 bg-gray-200 rounded-lg w-full mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-gray-200 rounded-lg h-64"></div>
              <div className="bg-gray-200 rounded-lg h-64"></div>
            </div>
          </div>
          <aside className="lg:col-span-1 space-y-8">
            <div className="bg-gray-200 rounded-lg h-24"></div>
            <div className="bg-gray-200 rounded-lg h-64"></div>
            <div className="bg-gray-200 rounded-lg h-64"></div>
          </aside>
        </div>
      </div>
    );
  }

  const categories = Object.keys(postsByCategory);
  const featuredPost = displayedPosts[0];
  const secondaryPosts = displayedPosts.slice(1, 3);
  const latestPosts = displayedPosts.slice(3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <main className="lg:col-span-3 space-y-16">
          {/* Featured Story */}
          {featuredPost && (
            <section aria-labelledby="featured-story">
              <h2 id="featured-story" className="sr-only">Featured Story</h2>
              <PostCard post={featuredPost} onClick={() => onPostSelect(featuredPost)} layout="featured" />
            </section>
          )}

          {/* Secondary Stories */}
          {secondaryPosts.length > 0 && (
            <section aria-labelledby="secondary-stories">
              <h2 id="secondary-stories" className="sr-only">Secondary Stories</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {secondaryPosts.map(post => (
                  <PostCard key={post.id} post={post} onClick={() => onPostSelect(post)} layout="secondary" />
                ))}
              </div>
            </section>
          )}

          {/* Latest Posts Grid */}
          {latestPosts.length > 0 && (
            <section aria-labelledby="latest-posts">
              <h2 id="latest-posts" className="text-2xl font-bold font-serif text-gray-900 border-b border-gray-200 pb-3 mb-8">Latest Updates</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                {latestPosts.map(post => (
                  <PostCard key={post.id} post={post} onClick={() => onPostSelect(post)} />
                ))}
              </div>
            </section>
          )}

          <div ref={ref} className="text-center py-8">
            {displayedPosts.length < allPosts.length && (
                 <button className="text-blue-600 hover:underline text-sm" disabled>
                     Loading More...
                 </button>
            )}
          </div>
        </main>

        <aside className="lg:col-span-1 space-y-8 lg:sticky lg:top-20 lg:self-start" role="complementary">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-bold font-serif text-gray-900 mb-4">Quick Search</h3>
            <input type="search" placeholder="Search articles..." className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500" aria-label="Search articles" />
          </div>

          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-bold font-serif text-gray-900 mb-4">Get Market Updates</h3>
            <form aria-label="Newsletter signup">
              <input type="email" placeholder="Enter your email" className="w-full p-2 border border-gray-300 rounded mb-2" aria-required="true" />
              <button type="submit" className="w-full p-2 bg-blue-600 text-white rounded hover:bg-blue-700">Subscribe</button>
            </form>
          </div>

          <div className="bg-gray-50 rounded-lg">
            <h3 className="font-bold font-serif text-gray-900 p-4 border-b border-gray-200">Categories</h3>
            <ul className="divide-y divide-gray-200">
              {categories.map(cat => (
                <li key={cat} className="p-4 hover:bg-gray-100 transition-colors">
                  <a href={`#${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="text-sm font-medium text-gray-900 hover:text-blue-600 relative group inline-block">
                    <span>{cat}</span>
                    <span className="absolute bottom-[-2px] left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 rounded-lg">
            <h3 className="font-bold font-serif text-gray-900 p-4 border-b border-gray-200">Popular Posts</h3>
            <ul className="divide-y divide-gray-200">
              {popularPosts.map(post => (
                <li key={post.id} className="p-4 hover:bg-gray-100 transition-colors">
                  <a href="#" onClick={(e) => { e.preventDefault(); onPostSelect(post); }} className="text-sm font-medium text-gray-900 hover:text-blue-600 relative group inline-block">
                    <span>{post.title}</span>
                    <span className="absolute bottom-[-2px] left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span>
                  </a>
                  <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mt-16 py-12 bg-gray-50 rounded-lg" role="region" aria-label="Popular Posts Carousel">
        <h2 className="text-3xl font-bold font-serif text-gray-900 mb-8 px-4 sm:px-6 lg:px-8">Popular Reads</h2>
        <div className="flex overflow-x-auto gap-8 snap-x scrollbar-hide px-4 sm:px-6 lg:px-8">
          {popularPosts.map(post => (
            <div key={post.id} className="min-w-[300px] snap-center">
              <CarouselPostCard post={post} onClick={() => onPostSelect(post)} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const Footer = ({ categories = [] }) => (
  <footer className="bg-white text-gray-700 border-t">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
        <div className="md:col-span-2 lg:col-span-2">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-md flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 font-serif">ZenNest</h3>
          </div>
          <p className="text-sm text-gray-600 max-w-sm mb-8">
            Africa’s most trusted rental platform. Find, list, and manage properties with ease—no agents, no stress.
          </p>
          <hr className="w-24 border-gray-300 mb-8" />
          <h4 className="font-semibold text-gray-900 mb-2 text-sm">STAY CONNECTED</h4>
          <p className="text-sm text-gray-600 mb-4">Get updates on new features and market insights.</p>
          <form className="flex">
            <input type="email" placeholder="Your email address" className="w-full px-4 py-2 text-sm border border-gray-300 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:outline-none" />
            <button type="submit" className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-r-md hover:bg-gray-300 text-sm">
              SUBSCRIBE
            </button>
          </form>
        </div>
        <div>
          <h4 className="font-semibold text-gray-500 mb-4 text-xs uppercase tracking-wider">For Renters</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="relative group inline-block"><span>Find Rentals</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
            <li><a href="#" className="relative group inline-block"><span>Short Stays</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-500 mb-4 text-xs uppercase tracking-wider">For Landlords</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="relative group inline-block"><span>List Property</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
            <li><a href="#" className="relative group inline-block"><span>For Real Estate Developers</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-500 mb-4 text-xs uppercase tracking-wider">Hosting</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="relative group inline-block"><span>Turn Your Property Into Revenue</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
            <li><a href="#" className="relative group inline-block"><span>ZenStays Hosting</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-gray-500 mb-4 text-xs uppercase tracking-wider">Blog Categories</h4>
          <ul className="space-y-3 text-sm">
            {categories.slice(0, 4).map(cat => (
              <li key={cat}><a href={`#${cat.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`} className="relative group inline-block"><span>{cat}</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a></li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-6 text-sm mb-4 md:mb-0">
          <a href="#" className="relative group inline-block"><span>About Us</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a>
          <a href="#" className="relative group inline-block"><span>Careers</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a>
          <a href="#" className="relative group inline-block"><span>Contact</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a>
          <a href="#" className="relative group inline-block"><span>Terms & Privacy</span><span className="absolute bottom-0 left-0 block w-full h-[1px] bg-blue-600 transition-transform duration-300 ease-out transform scale-x-0 group-hover:scale-x-100"></span></a>
        </div>
      </div>

      <div className="mt-8 pt-8 border-t border-gray-200 flex flex-col-reverse md:flex-row justify-between items-center">
        <p className="text-sm text-gray-500 mt-4 md:mt-0">&copy; 2025 ZenNest. All rights reserved.</p>
        <div className="flex space-x-4">
          <SocialIcon href="#"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg></SocialIcon>
          <SocialIcon href="#"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.85s-.011 3.584-.069 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.584-.012-4.85-.07c-3.252-.148-4.771-1.691-4.919-4.919-.058-1.265-.069-1.645-.069-4.85s.011-3.584.069-4.85c.149-3.225 1.664-4.771 4.919-4.919C8.416 2.175 8.796 2.163 12 2.163m0-2.163C8.74 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.74 0 12s.014 3.667.072 4.947c.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.74 24 12 24s3.667-.014 4.947-.072c4.358-.2 6.78-2.618 6.98-6.98C23.986 15.667 24 15.26 24 12s-.014-3.667-.072-4.947c-.2-4.358-2.618-6.78-6.98-6.98C15.667.014 15.26 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z"/></svg></SocialIcon>
          <SocialIcon href="#"><svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg></SocialIcon>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App Component ---
const App = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Add Google Fonts
  useEffect(() => {
    const link = document.createElement('link');
    link.href = "https://fonts.googleapis.com/css2?family=Lora:wght@700&family=Inter:wght@400;600;700&display=swap";
    link.rel = 'stylesheet';
    document.head.appendChild(link);
  }, [])

  // Simulate fetching post data when the component mounts
  useEffect(() => {
    const fetchPosts = async () => {
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate network latency
      const mockPosts = [
        { id: 1, title: "2025 Housing Market Forecast: Prices Up or Down in Lagos?", date: "Sep 22, 2025", type: "deep", category: "Market Trends & Insights", imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop", content: postContents[1] },
        { id: 11, title: "Client Success Story: From Renter to Dream Home Owner", date: "Sep 21, 2025", type: "visual", category: "Lifestyle & Stories", imageUrl: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?q=80&w=2070&auto=format&fit=crop", content: postContents[11] },
        { id: 2, title: "Top Neighborhoods for Investment in Lagos: Data-Driven Analysis", date: "Sep 20, 2025", type: "quick", category: "Market Trends & Insights", imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop", content: postContents[2] },
        { id: 5, title: "Why Lekki Phase 1 Is the Hottest Spot for Families in 2025", date: "Sep 19, 2025", type: "visual", category: "Neighborhood Spotlights", imageUrl: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?q=80&w=2070&auto=format&fit=crop", content: postContents[5] },
        { id: 7, title: "Budget-Friendly Kitchen Remodels That Increase Home Value", date: "Sep 18, 2025", type: "visual", category: "Home Improvement & Maintenance", imageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=2070&auto=format&fit=crop", content: postContents[7] },
        { id: 3, title: "10 Steps to Prepare Your Home for Sale: A Seller’s Checklist", date: "Sep 17, 2025", type: "deep", category: "Buying & Selling Guides", imageUrl: "https://images.unsplash.com/photo-1588793433358-81a1a43a6496?q=80&w=2070&auto=format&fit=crop", content: postContents[3] },
        { id: 9, title: "Navigating Mortgages: Fixed vs. Adjustable Rates in 2025", date: "Sep 16, 2025", type: "deep", category: "Financing & Legal Tips", imageUrl: "https://images.unsplash.com/photo-1595864192376-77885f8993c1?q=80&w=2070&auto=format&fit=crop", content: postContents[9] },
        { id: 4, title: "First-Time Homebuyer Mistakes to Avoid in a Competitive Market", date: "Sep 15, 2025", type: "quick", category: "Buying & Selling Guides", imageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop", content: postContents[4] },
        { id: 6, title: "Hidden Gems: Affordable Areas with High Growth Potential in Lagos", date: "Sep 14, 2025", type: "quick", category: "Neighborhood Spotlights", imageUrl: "https://images.unsplash.com/photo-1579579088232-4268383f5353?q=80&w=2070&auto=format&fit=crop", content: postContents[6] },
        { id: 8, title: "Seasonal Home Maintenance Checklist for Fall/Winter", date: "Sep 13, 2025", type: "quick", category: "Home Improvement & Maintenance", imageUrl: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?q=80&w=1974&auto=format&fit=crop", content: postContents[8] },
        { id: 10, title: "Tax Deductions Every Homeowner Should Know About", date: "Sep 12, 2025", type: "quick", category: "Financing & Legal Tips", imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1973&auto=format&fit=crop", content: postContents[10] },
        { id: 12, title: "Relocating to Lagos: What Out-of-Towners Need to Know", date: "Sep 11, 2025", type: "quick", category: "Lifestyle & Stories", imageUrl: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?q=80&w=2070&auto=format&fit=crop", content: postContents[12] },
      ];
      setPosts(mockPosts);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  // Memoized calculations to prevent re-computing on every render
  const postsByCategory = useMemo(() => posts.reduce((acc, post) => {
    if (!acc[post.category]) acc[post.category] = [];
    acc[post.category].push(post);
    return acc;
  }, {}), [posts]);
  
  const allPostsSorted = useMemo(() =>
    [...posts].sort((a, b) => new Date(b.date) - new Date(a.date)),
  [posts]);

  const recentPostsForSlider = useMemo(() => 
    allPostsSorted.slice(0, 4),
  [allPostsSorted]);

  const popularPosts = useMemo(() => 
    [...posts].sort(() => 0.5 - Math.random()).slice(0, 5), // Randomize for variety
  [posts]);

  const navLinks = [
    { name: 'Home', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg> },
    { name: 'Stays', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 21h20"/><path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16"/><path d="M9 21v-5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v5"/><path d="M9 10h6"/><path d="M9 6h6"/></svg> },
    { name: 'Blog', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4"/><path d="M16 2v20"/><path d="M11 7h5"/><path d="M11 12h5"/><path d="M11 17h5"/></svg> },
    { name: 'Tenants', href: '#', icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg> },
  ];

  const categoriesForFooter = Object.keys(postsByCategory);

  useEffect(() => {
    // Scroll to top when a post is selected
    if (selectedPost) {
      window.scrollTo(0, 0);
    }
  }, [selectedPost]);

  return (
    <div className="min-h-screen bg-white font-sans">
      {selectedPost ? (
        <div className="max-w-4xl mx-auto px-4 py-8">
          <article className="bg-white">
            <div className="relative h-64 md:h-96">
              <img src={selectedPost.imageUrl} alt={selectedPost.title} className="w-full h-full object-cover rounded-lg" />
            </div>
            <div className="p-6 md:p-10">
              <button onClick={() => setSelectedPost(null)} className="mb-6 text-blue-600 hover:text-blue-800 flex items-center group font-semibold">
                <svg className="mr-2 group-hover:-translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
                Back to News
              </button>
              <h1 className="text-3xl font-bold font-serif text-gray-900 mb-4">{selectedPost.title}</h1>
              <div className="prose max-w-none prose-lg prose-blue">
                {selectedPost.content}
              </div>
            </div>
          </article>
        </div>
      ) : (
        <>
          <HeroSlider 
            posts={recentPostsForSlider} 
            navLinks={navLinks}
            onPostSelect={setSelectedPost}
          />
          <section className="bg-gray-50 py-12 border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold font-serif text-gray-900 mb-2">Renting, Simplified</h2>
              <p className="text-lg text-gray-600">Discover the right services to master every situation.</p>
            </div>
          </section>
          <MainContent 
            onPostSelect={setSelectedPost}
            loading={loading}
            allPosts={allPostsSorted}
            postsByCategory={postsByCategory}
            popularPosts={popularPosts}
          />
        </>
      )}
      <Footer categories={categoriesForFooter} />
    </div>
  );
};

export default App;
