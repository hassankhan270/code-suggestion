import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { UsersStore } from '../data/users';
import { CreateUserDto, UpdateUserDto } from '../types/user';

export const UserController = {
  // Get all users
  getAllUsers(req: Request, res: Response): void {
    const users = UsersStore.findAll();
    res.json(users);
  },

  // Get user by ID
  getUserById(req: Request, res: Response): void {
    const { id } = req.params;
    const user = UsersStore.findById(id);

    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.json(user);
  },

  // Create new user
  createUser(req: Request, res: Response): void {
    const userData: CreateUserDto = req.body;

    if (!userData.name || !userData.email) {
      res.status(400).json({ message: 'Name and email are required' });
      return;
    }

    const newUser = {
      id: uuidv4(),
      ...userData,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const user = UsersStore.create(newUser);
    res.status(201).json(user);
  },

  // Update user
  updateUser(req: Request, res: Response): void {
    const { id } = req.params;
    const userData: UpdateUserDto = req.body;
    const existingUser = UsersStore.findById(id);

    if (!existingUser) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    const updatedUser = {
      ...existingUser,
      ...userData,
      updatedAt: new Date()
    };

    const user = UsersStore.update(id, updatedUser);
    res.json(user);
  },

  // Delete user
  deleteUser(req: Request, res: Response): void {
    const { id } = req.params;
    const deleted = UsersStore.delete(id);

    if (!deleted) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.status(204).send();
  }
}; 