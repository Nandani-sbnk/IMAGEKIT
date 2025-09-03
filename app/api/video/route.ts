import { connectToDB } from "@/lib/db";
import { NextRequest, NextResponse } from "next/server";
import Video, { IVideo } from "@/app/models/Video";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET(){
    try{
        await connectToDB();
        const videos = await Video.find({}).sort({createdAt: -1}).lean();

        if(!videos || videos.length === 0){
            return NextResponse.json({message: "No videos found"}, {status: 404})
        }
        return NextResponse.json({videos}, {status: 200})
    }catch(err){
        console.log(err);
        return NextResponse.json({message: "Internal server error"}, {status: 500})
    }
}

export async function POST(request: NextRequest){
    try{
        const session = await getServerSession(authOptions)

        if(!session){
            return NextResponse.json({message: "Unauthorized"}, {status: 401})
        }

        await connectToDB();

        const body: IVideo= await request.json();

        if(!body.title || !body.videoUrl || !body.thumbnailUrl || !body.description)
        {
            return NextResponse.json({message: "All fields are required"}, {status: 400})
        }

        const videoData = {
            ...body,
            controls: body?.controls ?? true,
            transformation:{
                height :1920,
                width: 1080,
                quality: body.transformations?.quality ?? 80,
            }
        }
        const newVideo = await Video.create(videoData)

        return NextResponse.json(newVideo)


    }catch(err){
        return NextResponse.json({message: "Internal server error"}, {status: 500})
    }
}