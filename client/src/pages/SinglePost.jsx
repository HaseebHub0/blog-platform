import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getPost, toggleLike, addComment, deleteComment, deletePost, getComments } from '../utils/posts';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function SinglePost() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchPost();
    fetchComments();
  }, [id]);

  const fetchPost = async () => {
    try {
      const data = await getPost(id);
      setPost(data.post);
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/posts');
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const data = await getComments(id);
      setComments(data.comments || []);
    } catch (error) {
      console.error('Failed to load comments:', error);
    }
  };

  const handleLike = async () => {
    if (!user) {
      toast.error('Please login to like posts');
      navigate('/login');
      return;
    }

    try {
      const data = await toggleLike(id);
      setPost((prev) => ({
        ...prev,
        likes: data.isLiked
          ? [...(prev.likes || []), user.id]
          : (prev.likes || []).filter((likeId) => likeId.toString() !== user.id.toString()),
      }));
      toast.success(data.message);
    } catch (error) {
      toast.error('Failed to like post');
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) {
      toast.error('Please enter a comment');
      return;
    }

    if (!user) {
      toast.error('Please login to comment');
      navigate('/login');
      return;
    }

    setCommentLoading(true);
    try {
      const data = await addComment(id, commentText);
      setComments([data.comment, ...comments]);
      setCommentText('');
      toast.success('Comment added successfully');
      // Refresh comments to get updated list
      fetchComments();
    } catch (error) {
      toast.error('Failed to add comment');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Are you sure you want to delete this comment?')) {
      return;
    }

    try {
      await deleteComment(id, commentId);
      setComments(comments.filter((comment) => comment._id !== commentId));
      toast.success('Comment deleted successfully');
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  const handleDeletePost = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }

    try {
      await deletePost(id);
      toast.success('Post deleted successfully');
      navigate('/posts');
    } catch (error) {
      toast.error('Failed to delete post');
    }
  };

  const isLiked = user && post?.likes?.some((likeId) => likeId.toString() === user.id.toString());
  const isAuthor = user && (post?.authorId?._id === user.id || post?.authorId === user.id);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!post) {
    return null;
  }

  return (
    <div className="py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Post Card */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm font-semibold rounded-full">
                {post.category}
              </span>
            </div>
            {isAuthor && (
              <div className="flex gap-4">
                <Link
                  to={`/posts/${id}/edit`}
                  className="text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  Edit
                </Link>
                <button
                  onClick={handleDeletePost}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </div>
            )}
          </div>

          <h1 className="text-4xl font-bold text-gray-800 mb-4">{post.title}</h1>

          <div className="flex items-center gap-4 text-sm text-gray-600 mb-6">
            <span className="font-medium">
              By {post.authorName || post.authorId?.name}
            </span>
            <span>•</span>
            <span>{new Date(post.createdAt).toLocaleDateString()}</span>
          </div>

          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">
              {post.content}
            </p>
          </div>

          {/* Like Button */}
          <div className="flex items-center gap-4 pt-6 border-t border-gray-200">
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                isLiked
                  ? 'bg-red-100 text-red-600 hover:bg-red-200'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <span className="text-xl">{isLiked ? '❤️' : '🤍'}</span>
              <span>{post.likes?.length || 0} Likes</span>
            </button>
            <span className="text-gray-600">
              💬 {comments.length} Comments
            </span>
          </div>
        </div>

        {/* Comments Section */}
        <div className="bg-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Comments</h2>

          {/* Comment Form */}
          {user ? (
            <form onSubmit={handleAddComment} className="mb-8">
              <textarea
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent mb-4"
                required
              />
              <button
                type="submit"
                disabled={commentLoading}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50"
              >
                {commentLoading ? 'Posting...' : 'Post Comment'}
              </button>
            </form>
          ) : (
            <div className="mb-8 p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-600 mb-2">Please login to comment</p>
              <Link
                to="/login"
                className="text-indigo-600 hover:text-indigo-800 font-medium"
              >
                Login
              </Link>
            </div>
          )}

          {/* Comments List */}
          {comments.length === 0 ? (
            <p className="text-gray-600 text-center py-8">No comments yet. Be the first to comment!</p>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => {
                const isCommentAuthor = user && (
                  comment.userId?._id === user.id || comment.userId === user.id
                );
                const canDelete = isCommentAuthor || isAuthor;

                return (
                  <div key={comment._id} className="border-b border-gray-200 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-medium text-gray-800">
                          {comment.userName || comment.userId?.name}
                        </p>
                        <p className="text-sm text-gray-500">
                          {new Date(comment.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      {canDelete && (
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="text-red-600 hover:text-red-800 text-sm"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                    <p className="text-gray-700">{comment.text}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Back Button */}
        <div className="mt-6">
          <Link
            to="/posts"
            className="inline-block text-indigo-600 hover:text-indigo-800 font-medium"
          >
            ← Back to All Posts
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SinglePost;

