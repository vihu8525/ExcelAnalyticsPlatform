import type { Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import type { IUser } from '../models/User.js'; 
import User from '../models/User.js';

const generateToken = (id: string, role: string) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'secret', {
    expiresIn: '7d',
  });
};

export const register = async (req: Request, res: Response) => {
  const { fullName, email, phone, password } = req.body;

  try {
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: 'User already exists' });

    // ✅ Tell TS this is IUser
    const user = await User.create({ fullName, email, phone, password }) as IUser;

    res.status(201).json({
      token: generateToken(user._id.toString(), user.role),
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error', error: err });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }) as IUser; // ✅ Fix here

    if (!user) return res.status(400).json({ msg: 'Invalid credentials' });

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return res.status(401).json({ msg: 'Invalid credentials' });

    res.json({
      token: generateToken(user._id.toString(), user.role),
      user: {
        id: user._id.toString(),
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ msg: 'Server error' });
  }
};
