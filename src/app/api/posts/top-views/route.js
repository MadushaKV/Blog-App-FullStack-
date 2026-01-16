//import { PrismaClient } from '@prisma/client'
import prisma from '@/utils/connect'
import { NextResponse } from 'next/server'

//const prisma = new PrismaClient()

export const GET = async () => {
    try {
        const topPosts = await prisma.post.findMany({
            select: {
                id: true,
                slug: true,
                title: true,
                views: true,
                createdAt: true,
                catSlug: true,
                img: true,
                user: {
                    select: {
                        name: true,
                    }
                }
            },
            orderBy: {
                views: 'desc'
            },
            take: 5
        })

        const formattedTopPosts = topPosts.map(post => ({
            id: post.id,
            slug: post.slug,
            title: post.title,
            views: post.views,
            createdAt: post.createdAt,
            catSlug: post.catSlug,
            img: post.img,
            user:{
                name: post.user.name,
            }         
 

            
        }))
        console.log('API: Fetched', formattedTopPosts.length, 'top posts');
        return NextResponse.json(formattedTopPosts, { status: 200 });

    } catch (error){
        console.error("API ERROR:", error);
        return NextResponse.json(
            { message: "Something went wrong", error: String(error) }, { status: 500 }
        );
    }
}