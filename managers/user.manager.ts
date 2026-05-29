import type { User } from "../types";

class UserManager {
  private users: Map<string, User>
  private static instance: UserManager

  constructor() {
    this.users = new Map()
  }

  static getInstance(): UserManager {
    if (!UserManager.instance) UserManager.instance = new UserManager();
    return UserManager.instance;
  }

  reset() {
    this.users = new Map()
  }
  
  add(user: User) {
    this.users.set(user.id, user)
  }

  update(userId: string, updatedUser: Partial<User>) {
    const existingUser = this.users.get(userId);

    if (existingUser) {
      this.users.set(userId, { ...updatedUser, ...existingUser });
    }
  }

  delete(userId: string){
    this.users.delete(userId);
  }

  get(userId: string) {
    return this.users.get(userId);
  }
}


export const userManager = UserManager.getInstance();