import AuthForm from "../components/AuthForm";
import { useAppDispatch } from "@/app/hooks";
import { loginUser } from "../auth.slice";

const Login = () => {
  const dispatch = useAppDispatch();

  return (
    <AuthForm
      title="Login"
      buttonText="Login"
      onSubmit={(data) =>
        dispatch(loginUser({ email: data.email, password: data.password }))
      }
    />
  );
};

export default Login;
