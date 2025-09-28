import React from 'react';

function PostCard({ post }) {
  return (
    <div className="card">
      <img src={post.image} alt="post" className="card-img"/>
      <div className="card-body">
        <div className="card-category">{post.category}</div>
        <div className="card-title">{post.title}</div>
        <div className='text'>
          <p>I have worked in UX  for the better part of a decade .From now on I plan to reinvent</p>
        </div>
        <div className="card-author">
          <img src={post.profileimage} alt="profile" className="card-profile"/>
           {post.author}</div>
        
      </div>
    </div>
  );
}

export default PostCard;
