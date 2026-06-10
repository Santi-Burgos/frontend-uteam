import { useEffect, useState } from "react"
import { getComments } from "../../action/actions";
import "./ShowPost.css";

export const ShowPost = ({
  postBy,
  titlePost,
  bodyPost,
  postId,
  onClose,
}) => {
  const [dataComments, setDataComments] = useState([]);

  useEffect(() => {
    const loadComments = async () => {
      const data = await getComments({ postId });
      setDataComments(data);
    }

    loadComments();
  }, [postId])

  return (
    <div className="modal-container">
      <div className="header-modal">
        <div className="header-post-modal">
          <span>{postBy}</span>
          <button onClick={onClose}>X</button>
        </div>
        <div className="body-post-modal">
          <h3>{titlePost}</h3>
          <p>{bodyPost}</p>
        </div>
      </div>
      <div className="comments-sections">
        {dataComments.map((comment)=> (
          <div className="comments-header" key={comment.id}>
            <h3>
              {comment.name}
            </h3>
            <div className="comments-body">
              {comment.body}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}