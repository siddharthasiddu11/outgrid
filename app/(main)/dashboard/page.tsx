import { checkUser } from "@/actions/check-user";
import { redirect } from "next/navigation";

const DashboardPage = async () => {
  const user = await checkUser();
  if (!user) {
    redirect("/sign-in");
  }

  return <div>
    <h1>Welcome, {user.name ?? user.email}</h1>
    <p>{user.id}</p>
  </div>;
};

export default DashboardPage;