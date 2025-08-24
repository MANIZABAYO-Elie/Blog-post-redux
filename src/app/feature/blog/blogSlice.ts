import { createSlice} from "@reduxjs/toolkit";
import type {PayloadAction} from "@reduxjs/toolkit";



export interface Comment{
    id:number;
    postId:number;
    text:string;
}

export interface Post{
    id:number;
    title:string;
    content:string;
    comments?:Comment[];
    
}
 export interface postsState {
  posts: Post[];
 
}

const initialState: postsState = {
    posts:[],
};

const postsSlice = createSlice({
    name: "post",
    initialState,
    reducers:{
   
    addPost:(state, action: PayloadAction<Post>)=>{
        state.posts.push(action.payload)
    },
    deletePost:(state, action: PayloadAction<number>)=>{
      state.posts = state.posts.filter((post)=> post.id !==action.payload)  
    },
    }
})
export const {addPost,deletePost } =postsSlice.actions;
export default postsSlice.reducer;