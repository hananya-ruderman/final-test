import jwt from 'jsonwebtoken'

export function autheticateUser(req, res, next){
    
    const token = req.cookies.currentUser
    if (!token){
       return res.status(401).send("no token has been send")
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded)=>{
        if (err) throw new Error("invalid token")
        req.user = decoded
    })

    next()

}

export function requireAdmin(req, res, next){
    const {user_type} = req.user.user_type
    if (!user_type || user_type !== "admin"){
        return res.status(403).send("user is not authorized")
    }
    next()
}

export function requireIntelegent(req, res, next){
     const {user_type} = req.user.user_type
    if (!user_type || user_type !== "intelegent"){
        return res.status(403).send("user is not authorized")
    }
    next()
}
