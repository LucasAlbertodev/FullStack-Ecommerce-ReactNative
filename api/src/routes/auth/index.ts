import { Router, Request, Response} from 'express';
import { createUserSchema, loginSchema, usersTable } from '../../db/userSchema';
import { validateData } from '../../middlewares/validationMiddlewares';
import { db } from '../../db/index.js';

import bcrypt from 'bcryptjs';
import { eq } from 'drizzle-orm';
import jwt from 'jsonwebtoken';
import { UserPayload, AuthResponse } from '../../types/auth/interface/auth.interface';

const router = Router();

const generateUserToken = (user: UserPayload) => {
  if(!process.env.JWT_SECRET) throw new Error('Failed to generate token');
  return jwt.sign({ userId: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

router.post('/register', validateData(createUserSchema), async (req:Request, res:Response) => {
  try {
    const data = req.body;
    console.log(req.body);
    data.password = await bcrypt.hash(data.password, 10);
    data.role = data.role === 'admin' ? 'admin' : 'user';

    const [user] = await db.insert(usersTable).values(data).returning();

    // @ts-ignore
    delete user.password;
    const token = generateUserToken({
      id: user.id,
      email: user.email,
      role: user.role as 'user' | 'admin',
      name: user.name!
    });
    //console.log(token)

    res.status(201).json({ user, token });
  } catch (e) {
    console.log(e);
    res.status(500).send('Something went wrong');
  }
});

router.post('/login', validateData(loginSchema), async (req:Request, res:Response) => {
  try {
    
    const { email, password } = req.body;

    const [user] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.email, email));

    if (!user) {
      return res.status(401).json({ error: 'Authentication failed' });
    }

    const matched:boolean = await bcrypt.compare(password, user.password);

    if (!matched) {
     return res.status(401).json({ error: 'Authentication failed' });
    }

    // create a jwt token
    const token = generateUserToken({
      id: user.id,
      email: user.email,
      password: user.password,
      role: user.role,
      name: user.name!
    });
    // @ts-ignore
    delete user.password;

    res.status(200).json({ token, user });
  } catch (e) {
    res.status(500).send('Something went wrong');
  }
});

export default router;
