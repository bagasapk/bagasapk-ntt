import { Toaster } from "sonner";
import { LoginBox } from "./components/LoginBox";

const Login = () => {
  return (
    <div className="bg-[#fafafa] p-4 md:p-0 h-screen flex items-center justify-center">
      <div className="w-full md:w-1/3 mx-auto">
        <LoginBox />
      </div>
      <Toaster />
    </div>
  );
};

export default Login;
