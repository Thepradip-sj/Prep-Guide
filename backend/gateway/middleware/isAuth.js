import redis from '../../shared/redis/redis.js';
export const isAuth = async (req, res, next) => {
    try{
        const sessionId = req.cookies?.session;
        if(!sessionId){
            return res.status(401).json({message:"Unauthorized"});
            
        }
       
        const session = await redis.get(`session:${sessionId}`);

        console.log("Redis session:", session);

        if(!session){
            console.log("❌ Session not found in Redis");
            return res.status(401).json({message:"Session Expired!"});
        }
        req.user=JSON.parse(session);
        next();
       
    }catch(error){
        return res.status(500).json({message:error.message});

    }

}