import useGetMe from "@/queries/useGetMe";
import useAuthStore from "@/stores/Auth.store";
import { Link } from "@tanstack/react-router";

const DashboardHome = () => {
  const auth = useAuthStore();
  const { isLoading } = useGetMe();

  if (isLoading) return <div className="p-4">Loading...</div>;

  return (
    <div className="p-4">
      <p className="text-xl">
        Welcome{" "}
        <span className="font-bold">
          {auth.firstName} {auth.lastName}
        </span>
        ,
      </p>
      <Link to="/products" className="text-sm">
        Go to product page to see your products. You can add, edit, and delete
        products here.
      </Link>
    </div>
  );
};

export default DashboardHome;
