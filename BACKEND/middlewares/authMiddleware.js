const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try{
        const token = req.header('Authorization')?.split(' ')[1];
        if(!token){
            return res.status(401).json({
                error:"Access denied, token missing from header at try block"
            })
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        console.error(err);
        res.status(401).json({
            error:"Access denied, token invalid at catch block"
        })
    }
};

module.exports = authMiddleware;