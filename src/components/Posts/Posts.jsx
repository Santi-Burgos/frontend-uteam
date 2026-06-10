import { useEffect, useState } from "react";
import { getPosts, getUsers, createPost, updatePost, deletePost } from "../../action/actions";
import { ShowPost } from "../ShowPost/ShowPost";
import { PostItem } from "../PostItem/PostItem";
import { PostForm } from "../PostForm/PostForm";
import "./Posts.css";

export const Posts = () => {
  const [dataPost, setDataPost] = useState([]);
  const [dataUser, setDataUser] = useState([]);
  const [selectedPost, setSelectedPost] = useState(null);
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingPost, setEditingPost] = useState(null);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const data = await getPosts();
        const users = await getUsers();
        setDataPost(data);
        setDataUser(users);
      } catch (error) {
        console.error(error);
      }
    }
    loadPost();
  }, []);

  const usersById = Object.fromEntries(
    dataUser.map(user => [user.id, user])
  );

  const handleCreatePost = async (postData) => {
    try {
      const newPost = await createPost(postData);
      setDataPost([{ ...newPost, id: Date.now() }, ...dataPost]); 
      setIsFormOpen(false);
    } catch (error) {
      console.error('Error creando un post', error);
    }
  };

  const handleUpdatePost = async (postData) => {
    try {
      await updatePost(editingPost.id, postData);
      setDataPost(dataPost.map(p => p.id === editingPost.id 
        ? { ...p, ...postData } : p
      ));
      setEditingPost(null);
    } catch (error) {
      console.error('Error editando un post', error);
    }
  };

  const handleDeletePost = async (postId) => {
    try {
      await deletePost(postId);
      setDataPost(dataPost.filter(p => p.id !== postId));
    } catch (error) {
      console.error('Error eliminando el post', error);
    }
  };

  return (
    <div className="section-container">
      {isFormOpen || editingPost ? (
        <PostForm 
          post={editingPost} 
          onSubmit={editingPost ? handleUpdatePost : handleCreatePost} 
          onCancel={() => { 
            setIsFormOpen(false); 
            setEditingPost(null); 
          }} 
        />
      ) : (
        <button 
          onClick={() => setIsFormOpen(true)} 
          className="create-post-btn"
        >
          Crear Nuevo Post
        </button>
      )}

      <section>
        {dataPost ? dataPost?.map((post) =>
          <PostItem 
            key={post.id} 
            post={post} 
            author={usersById[post.userId]} 
            onClick={setSelectedPost} 
            onEdit={setEditingPost} 
            onDelete={handleDeletePost} 
          />
        ) : (
          <div>
            No hay posts que cargar
          </div>
        )}
      </section>
      
      {selectedPost && (
        <ShowPost
          postBy={usersById[selectedPost.userId]?.username}
          titlePost={selectedPost.title}
          bodyPost={selectedPost.body}
          postId={selectedPost.id}
          onClose={() => setSelectedPost(null)}
        />
      )}
    </div>
  )
}