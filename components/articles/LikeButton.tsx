"use client"
import { Bookmark, Share2, ThumbsUp } from "lucide-react"
import { Button } from "../ui/button"
import { useOptimistic, useTransition } from "react"
import { likeDislikeToggle } from "@/actions/like-dislike"
import { Like } from "@prisma/client"

type LikeButtonProps = {
    articleId:string,
    likes:Like[],
    isLiked:boolean
}

const LikeButton:React.FC<LikeButtonProps> = ({articleId,likes,isLiked}) =>{
    const [optimisticLike,setOptimisticLike] = useOptimistic(likes.length);
    const [isPending,startTransition] = useTransition();
    const handleLikeDislike = async () =>{
        startTransition(async ()=>{
            setOptimisticLike(isLiked ? optimisticLike-1 : optimisticLike+1)
            await likeDislikeToggle(articleId)
        })
    }
    return (
        <div className="flex mb-12 border-t pt-8">
            <form action={handleLikeDislike} className="gap-4 flex">
                <Button disabled={isPending} type="submit" variant={'ghost'} className="cursor-pointer">
                    <ThumbsUp className="h-5 w-5"/>
                    {optimisticLike}
                </Button>
                 <Button variant={'ghost'} className="cursor-pointer">
                    <Bookmark className="h-5 w-5"/>
                </Button>
                 <Button variant={'ghost'} className="cursor-pointer">
                    <Share2 className="h-5 w-5"/>
                    0
                </Button>
            </form>
        </div>
    )
}
export default LikeButton