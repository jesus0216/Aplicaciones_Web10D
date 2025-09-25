import React from 'react';
import PostItem from './PostItem';

function PostList({ posts, onDeleted, onUpdated }) {
    return (
        <div>
            {posts.slice(0, 20).map(post => (
                <PostItem key={post.id} post={post} onDeleted={onDeleted} onUpdated={onUpdated} />
            ))}
        </div>
    );
}

export default PostList;
