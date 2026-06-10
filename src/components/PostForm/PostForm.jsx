import { useState, useEffect } from 'react';
import './PostForm.css';

export const PostForm = ({ post, onSubmit, onCancel }) => {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  useEffect(() => {
    if (post) {
      setTitle(post.title);
      setBody(post.body);
    } else {
      setTitle('');
      setBody('');
    }
  }, [post]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, body, userId: post ? post.userId : 1 });
  };

  return (
    <div className="post-form-container">
      <h3>
        {post ? 'Editar Post' : 'Crear Nuevo Post'}
      </h3>
      <form onSubmit={handleSubmit} className="post-form">
        <input 
          type="text" 
          placeholder="Título" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)} 
          required 
          className="post-form-input"
        />
        <textarea 
          placeholder="Contenido" 
          value={body} 
          onChange={(e) => setBody(e.target.value)} 
          required 
          rows="4"
          className="post-form-textarea"
        />
        <div className="post-form-actions">
          <button 
            type="submit" 
            className="submit-btn"
          >
            {post ? 'Actualizar' : 'Crear'}
          </button>
          <button 
            type="button" 
            onClick={onCancel} 
            className="cancel-btn"
          >
            Cancelar
          </button>
        </div>
      </form>
    </div>
  );
};
