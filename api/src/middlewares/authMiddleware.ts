import { Request, Response, NextFunction } from 'express';
import jwt,{ JwtPayload }  from 'jsonwebtoken';

interface JwtPayloadCustom extends JwtPayload {
  userId: number;
  role: string;
}

export function verifyToken(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.header('Authorization');
  const token = authHeader?.split(' ')[1]
  const JWT_SECRET = process.env.JWT_SECRET
  
  if (!JWT_SECRET) {
  throw new Error("JWT_SECRET not defined in env");
  }

  if (!token) {
    res.status(401).json({ error: 'Access denied' });
    return;
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayloadCustom;
    console.log({decoded});

    if (!decoded.userId) {
      res.status(401).json({ error: 'Invalid Token' });
      return;
    }

    if(decoded.role === 'user'){
      res.status(403).json({error: 'Access no authorized'});
      return;
    }
    
    req.userId = decoded?.userId;
    req.role = decoded?.role;
    next();
  } catch (error) {
    console.log(error);
    res.status(401).json({ error: 'Access denied' });
  }
}


export function verifySeller(req: Request, res: Response, next: NextFunction) {
  const role = req.role;

  if (role === 'user') {
    res.status(403).json({ error: 'Access denied' });
    return;
  }

  next();
}
