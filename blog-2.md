**Topic 2: How do Pick and Omit utility types prevent code duplication while creating specialized "slices" of a master interface?**

When applications grow, the same interface is often reused in multiple places. Creating separate interfaces for every situation leads to duplicated code. TypeScript's utility types such as Pick and Omit help create specialized versions of existing interfaces while following the DRY (Don't Repeat Yourself) principle.

Master Interface

Suppose an application has the following interface:

interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}
Using Pick

Pick creates a new type containing only selected properties.

type PublicUser = Pick<User, "id" | "name" | "email">;

The new type becomes:

{
  id: number;
  name: string;
  email: string;
}
Using Omit

Omit creates a new type by removing selected properties.

type UserWithoutPassword = Omit<User, "password">;

The resulting type contains every property except password.

Why Use Pick and Omit?

Benefits include:

Less duplicated code.
Easier maintenance.
Changes only need to be made in one place.
Better consistency across the project.
Improved readability.
DRY Principle

The DRY principle stands for Don't Repeat Yourself.

Instead of writing multiple interfaces:

interface UserSummary {
  id: number;
  name: string;
  email: string;
}

You can simply write:

type UserSummary = Pick<User, "id" | "name" | "email">;

If the User interface changes later, the derived types automatically stay synchronized.