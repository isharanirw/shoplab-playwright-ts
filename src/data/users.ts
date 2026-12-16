export type Role = 'customer' | 'admin';

export interface User {
    email : string;
    password : string;
    role : Role;
    note? : string; // optional
}

export const customer1: User = {
    email: 'customer1@shoplab.test',
    password: 'Test@1234',
    role: 'customer'
};

export const customer2: User = {
    email: 'customer2@shoplab.test',
    password: 'Test@1234',
    role: 'customer',
    note: 'no orders and an empty cart'
};

export const lockedCustomer: User = {
    email: 'locked@shoplab.test',
    password: 'Test@1234',
    role: 'customer',
    note: 'login refused with 423'
};
export const admin1: User = {
    email: 'admin@shoplab.test',
    password: 'Admin@1234',
    role: 'admin',
    note: 'Full access to the admin panel'
};

export const users : User[] = [customer1, customer2, lockedCustomer, admin1]; //User[] means an array of User objects

export function findByRole (role: Role): User[] {
    return users.filter((user) => user.role === role);
}