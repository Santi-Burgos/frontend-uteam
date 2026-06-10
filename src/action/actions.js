import { API } from "../api";

export const getPosts = async() =>{
  try {
    const url = `${API}/posts`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`)
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const createPost = async(postData) =>{
  try {
    const url = `${API}/posts`;
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const updatePost = async(postId, postData) =>{
  try {
    const url = `${API}/posts/${postId}`;
    const response = await fetch(url, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(postData)
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deletePost = async(postId) =>{
  try {
    const url = `${API}/posts/${postId}`;
    const response = await fetch(url, {
      method: "DELETE"
    });
    if (!response.ok) {
      throw new Error(`Error: ${response.status}`);
    }
    return true;
  } catch (error) {
    console.error(error);
    throw error;
  }
};


export const getUsers = async() =>{
  try{
    const url = `${API}/users`
    const response = await fetch(url);
    if(!response.ok){
      throw new Error(`Error: ${response.status}`)
    }
    const data = await response.json();
    return data;
  }catch(error){
    console.error(error);
    throw error;
  }
}

export const getComments = async({postId}) =>{
  try{
    const url = `${API}/posts/${postId}/comments `
    const response = await fetch(url)
    if(!response.ok){
      throw new Error(`Error: ${response.status}`)
    }
    const data = await response.json();
    return data;
  }catch(error){
    console.error(error);
    throw error;
  }
}