import { STRINGS } from "@/constants/strings";
import useGetLogin from "@/queries/useGetLogin";
import useAuthStore from "@/stores/Auth.store";
import type { PostLogin, PostLoginResponse } from "@/types/Auth.types";
import { useNavigate } from "@tanstack/react-router";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const useLogin = () => {
  const { register, handleSubmit, formState } = useForm<PostLogin>();
  const { mutateAsync, isPending } = useGetLogin();
  const setAuth = useAuthStore((s) => s.setState);
  const navigate = useNavigate();

  const handleSuccessLogin = (res: PostLoginResponse) => {
    toast.success("Login berhasil", {
      duration: 5000,
      position: "top-center",
    });

    localStorage.setItem(STRINGS.accessToken, res.accessToken);
    localStorage.setItem(STRINGS.refreshToken, res.refreshToken);
    setAuth({ firstName: res.firstName, lastName: res.lastName });
    navigate({ to: "/home" });
  };

  const handleFailedLogin = (err: AxiosError<{ message: string }>) => {
    toast.error(err.response?.data?.message, {
      duration: 5000,
      position: "top-center",
      style: {
        background: "#3b3b3b",
        color: "#fff",
      },
    });
  };

  const onSubmit = (data: PostLogin) => {
    mutateAsync(data).then(handleSuccessLogin).catch(handleFailedLogin);
  };

  return {
    register,
    handleSubmit,
    formState,
    onSubmit,
    isPending,
  };
};

export default useLogin;
