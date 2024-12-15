export interface User {
  id: number;
  first_name: string;
  last_name: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}
export async function usersLoader() {
  const token =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzM0Mjk1NDY1LCJpYXQiOjE3MzQyOTQ4NjUsImp0aSI6IjgwMGYwMTQ4ODc3ZDRmNjQ4NDgzMzVjMzVmNTY2ZmM0IiwidXNlcl9pZCI6NTl9.qSBDdSYAC09V5-ofD_qcfO1I_Q7Bp9cTwwsdyPqx0tQ";
  const response = await fetch(
    "https://fe1111.projects.academy.onlyjs.com/api/v1/users/my-account",
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  const responseJSON = (await response.json()) as User[];
  return { users: responseJSON };
}

export type UsersLoaderReturn = Awaited<ReturnType<typeof usersLoader>>;
