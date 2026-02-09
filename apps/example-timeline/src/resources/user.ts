const userApi = "http://localhost:8000/api/users";
export const createUser: (user: {
  name: string;
  email: string;
  password: string;
}) => Promise<any> = async (user) => {
  return await (
    await fetch(userApi, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    })
  ).json();
};
