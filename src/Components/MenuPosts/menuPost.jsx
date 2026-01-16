'use client';

import React, { useEffect, useState } from 'react';
import styles from './menuPost.module.css';
import Image from 'next/image';
import Link from 'next/link';

export const MenuPost = ({ withImage }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        
        const response = await fetch('/api/posts/top-views', { 
          cache: 'no-store' 
        });

        console.log('Response status:', response.status);
        
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('API Response first post:', data[0]); // Debug what you get
        setPosts(data);
        setError(null);
      } catch (err) {
        console.error('Error fetching posts:', err);
        setError('Failed to load popular posts. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  // Format date to readable format
  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown date';
    
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Unknown date';
    }
  };

  // Get category color class based on slug
  const getCategoryClass = (catSlug) => {
    if (!catSlug) return styles.travel;
    
    const categoryMap = {
      general: styles.general,
      coding: styles.coding,
      travel: styles.travel,
      fashion: styles.fashion,
      food: styles.food,
      culture: styles.culture,
      style: styles.style,
    };
    
    return categoryMap[catSlug.toLowerCase()] || styles.travel;
  };

  // Get full image URL (handle relative paths)
  const getImageUrl = (imgPath) => {
    if (!imgPath) return '/p1.jpeg';
    
    // If it's already a full URL
    if (imgPath.startsWith('http')) {
      return imgPath;
    }
    
    // If it's a relative path starting with /
    if (imgPath.startsWith('/')) {
      return imgPath;
    }
    
    // Otherwise, assume it's in public folder
    return `/${imgPath}`;
  };

  // Loading state
  if (loading) {
    return (
      <div className={styles.items}>
        <div className={styles.loadingContainer}>
          <div className={styles.loadingSpinner}></div>
          <p>Loading popular posts...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={styles.items}>
        <div className={styles.errorContainer}>
          <p className={styles.errorMessage}>{error}</p>
          <button 
            className={styles.retryButton}
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (!posts || posts.length === 0) {
    return (
      <div className={styles.items}>
        <div className={styles.emptyContainer}>
          <p>No popular posts available yet.</p>
          <p className={styles.emptySubtext}>Check back later!</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.items}>
      {posts.map((post, index) => (
        <Link 
          href={`/posts/${post.slug}`} 
          key={post.id || `post-${index}`}
          className={styles.item}
        >
          {/* POST IMAGE */}
          {withImage && (
            <div className={styles.imgContainer}>
              <Image 
                src={getImageUrl(post.img)}  // Fixed: use post.img for post image
                alt={post.title || 'Post image'} 
                fill
                className={styles.image}
                sizes="60px"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/p1.jpeg';
                }}
              />
            </div>
          )}
          
          {/* Post content */}
          <div className={styles.textContainer}>
            {/* Category tag */}
            <span className={`${styles.category} ${getCategoryClass(post.catSlug)}`}>
              {post.catSlug ? post.catSlug.charAt(0).toUpperCase() + post.catSlug.slice(1) : 'General'}
            </span>
            
            {/* Post title */}
            <h3 className={styles.postTitle}>
              {post.title || 'Untitled Post'}
            </h3>
            
            {/* Author and date - FIXED LINE BELOW */}
            <div className={styles.detail}>
              <span className={styles.userName}>
                {post.user?.name || 'Anonymous'}  {/* FIXED: post.user.name not post.user.image */}
              </span>
              <span className={styles.date}>
                - {formatDate(post.createdAt)}
              </span>
            </div>
            
            {/* Views count */}
            <div className={styles.views}>
              {/* <span className={styles.viewsIcon}>👁️</span> */}
              <span className={styles.viewsCount}>
                {post.views?.toLocaleString() || 0} views
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};