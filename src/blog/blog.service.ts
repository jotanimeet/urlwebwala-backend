import Blog from "../models/blog.model.ts";

// create Blog
export const createBlog = async (blogData:any) => {
    const blog = await Blog.create(blogData);
    return blog; 
}

// get all blog
export const getAllBlogs = async () => {
    const blogs = await Blog.find().sort({ createdAt : -1 });
    return blogs;
}

// get blog by id
export const getBlogById = async (id:string) => {
    const blog = await Blog.findById(id);
    return blog;
}

// update blog
export const updateBlog = async (id:string, updateData:any) => {
    const blog = await Blog.findByIdAndUpdate(id,updateData,{
        new: true,
        runValidators: true
    });
    return blog;
}

// delete blog
export const deleteBlog = async (id:string) => {
    const blog = await Blog.findByIdAndDelete(id);
    return blog;
}