import jwt from "jsonwebtoken";

const SECRET_KEY = "mySuperSecretKey";


export const verifyToken = (req, res, next) => {
    let token = req.headers["authorization"];
    
    if (!token) return res.status(403).json({ message: "No token provided" });
    
    if (token.startsWith("Bearer ")) {
        token = token.split(" ")[1];
    }

    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json({ message: "Invalid token" });
        
        req.admin = decoded;
        next();
    });
};



// export const verifyToken = (req, res, next) =>  {
//     const token = req.headers["authorization"];

//     if(!token) return res.status(403).json({ message: "No token provided"});

//     jwt.verify(token, SECRET_KEY, (err, decoded) => {
//         if(err) return res.status(401).json({ message: "Invalid token"});

//         req.admin = decoded;
//         next();
//     });

// }
