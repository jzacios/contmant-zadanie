import rawData from '../data/users.json';
import type { User } from '../types';

export async function fetchUsers(): Promise<User[]> {
  return rawData as User[];
}
