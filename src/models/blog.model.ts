import mongoose ,{Schema,Document,Types} from "mongoose";

export interface IBlog extends Document
{
    title: string;
    slug: string;
    featuredImage: string;
    imageAlt: string;
    publishedAt: Date;
    shortDescription1: string;
    shortDescription2: string;
    content: string;
    category: string;
    tags: string[];
    relatedBlogs: Types.ObjectId[];
    status: "draft" | "published";
    isFeatured: boolean;
    readTime: number;
    views: number;
}

const blogSchema = new Schema<IBlog>({
    
    title:{type:String, required:true, trim:true},
    slug:{type:String, required:true, lowercase:true, trim:true},
    featuredImage: {type:String, required:true},
    imageAlt: {type:String, default:""},
    publishedAt: {type:Date, required:true},
    shortDescription1: {type:String, required:true,  trim:true},
    shortDescription2: {type:String, required:true,  trim:true},
    content : {type:String, required:true},
    category: {type:String, required:true, trim:true},
    tags: { type: [String],default: [],},
    relatedBlogs: [{type:Schema.Types.ObjectId, ref: "Blog"}],
    status: { type: String, enum:["draft", "published"], default: "draft",},
    isFeatured: {type: Boolean,default: false,},
    readTime: {type: Number, default: 0, min: 0,},
    views: {type: Number,default: 0,min: 0,}

},{timestamps:true});


const Blog = mongoose.model<IBlog>("Blog", blogSchema);

export default Blog;