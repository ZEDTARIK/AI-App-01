
import { User, UserRole, UserStatus } from '../types';

const INITIAL_USERS: User[] = [
  {
    id: '1',
    name: 'Sarah Connor',
    email: 'sarah.c@sky.net',
    role: UserRole.ADMIN,
    status: UserStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    lastActive: '2 mins ago'
  },
  {
    id: '2',
    name: 'John Doe',
    email: 'john.doe@example.com',
    role: UserRole.EDITOR,
    status: UserStatus.ACTIVE,
    avatar: 'https://picsum.photos/seed/john/100/100',
    lastActive: '1 hour ago'
  },
  {
    id: '3',
    name: 'Emily Davis',
    email: 'emily.d@corp.com',
    role: UserRole.VIEWER,
    status: UserStatus.INACTIVE,
    avatar: 'https://picsum.photos/seed/emily/100/100',
    lastActive: '2 days ago'
  }
];

class UserService {
  private users: User[] = [...INITIAL_USERS];

  getAll(): User[] {
    return [...this.users];
  }

  getById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  create(userData: Omit<User, 'id' | 'lastActive' | 'avatar'>): User {
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9),
      avatar: `https://picsum.photos/seed/${Math.random()}/100/100`,
      lastActive: 'Just now'
    };
    this.users.unshift(newUser);
    return newUser;
  }

  update(id: string, updates: Partial<User>): User | null {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return null;
    
    this.users[index] = { ...this.users[index], ...updates };
    return this.users[index];
  }

  delete(id: string): boolean {
    const initialLength = this.users.length;
    this.users = this.users.filter(u => u.id !== id);
    return this.users.length < initialLength;
  }
}

export const userService = new UserService();
