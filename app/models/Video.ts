import mongoose ,{Schema ,model ,models} from "mongoose";
import { minify } from "next/dist/build/swc/generated-native";

export const VIDEO_DIMENSIONS = {
    width:1080,
    height:1920,

}as const;

//declaring the video schema data type
export interface IVideo{
    _id?: mongoose.Types.ObjectId;
    title: string;
    description: string;
    videoUrl: string;
    thumbnailUrl: string;
    controls?: boolean;
    transformations?: {
        width: number;
        height: number;
        quality?: number;
    }
}

//defining the video schema
const videoSchema = new Schema<IVideo>(
    {
        title:{
            type: String,
            required: true
        },
        description:{
            type: String,
            required: true
        },
        videoUrl:{
            type: String,
            required: true
        },
        thumbnailUrl:{
            type: String,
            required: true
        },
        controls:{
            type: Boolean,
            default: true
        },
        transformations:{
            width:{
                type: Number,
                default: VIDEO_DIMENSIONS.width,
            },
            height:{
                type: Number,
                default: VIDEO_DIMENSIONS.height,
            },
            quality:{
                type: Number,
                min:1,
                max:100,
            },  
        }
    
    },{timestamps:true}
)

//creating the video model
const Video = models.Video || model<IVideo>('Video', videoSchema);

export default Video