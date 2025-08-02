import { User } from '../types/user';

// In-memory store
const users: Map<string, User> = new Map();

export const UsersStore = {
  findAll(): User[] {
    return Array.from(users.values());
  },

  findById(id: string): User | undefined {
    return users.get(id);
  },

  create(user: User): User {
    users.set(user.id, user);
    return user;
  },

  update(id: string, user: User): User | undefined {
    if (!users.has(id)) {
      return undefined;
    }
    users.set(id, user);
    return user;
  },

  delete(id: string): boolean {
    return users.delete(id);
  }
}; 