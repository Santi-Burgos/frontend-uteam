import './PostItem.css';

export const PostItem = ({ post, author, onClick, onEdit, onDelete }) => {
  return (
    <div className="post-item-container">
      <div className="post-item-header">
        <h1 
          onClick={() => onClick(post)} 
          className="post-author-name"
        >
          {author?.username || 'Sin autor'}
        </h1>
        <div className="post-item-actions">
          <button onClick={(e) => {
            e.stopPropagation();
            onEdit(post);
          }}
            className="edit-btn"
          >
            Editar
          </button>
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              onDelete(post.id); 
            }} 
            className="delete-btn"
          >
            Eliminar
          </button>
        </div>
      </div>
      <div className="post-item-body" 
        onClick={() => 
          onClick(post)}
      >
        <h3>{post.title}</h3>
        <p>{post.body}</p>
      </div>
    </div>
  );
};
