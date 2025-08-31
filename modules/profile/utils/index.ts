import { db } from "@/lib/db";

export async function getAvailableUsernameSuggestions(base:string,count=3,maxTries=10){
    const suggestions:string[]=[];

    for(let i=1;suggestions.length<count&&i<maxTries;i++){
        const candidate=`${base}${i}`

        const exist=await db.user.findUnique({
            where:{
                username:candidate
            }
        })

        if(!exist){
            suggestions.push(candidate)
        }
    }

    return suggestions;
}