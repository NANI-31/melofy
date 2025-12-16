import { useAppDispatch } from "@/app/hooks";
import { registerUser } from "../auth.slice";

const Register = () => {
  const dispatch = useAppDispatch();

  const handleRegister = (data: Record<string, string>) => {
    dispatch(
      registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      })
    );
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleRegister(Object.fromEntries(new FormData(e.currentTarget)));
      }}
      className="space-y-4 max-w-md mx-auto"
    >
      <h2 className="text-2xl font-bold text-center">Register</h2>
      <input name="name" placeholder="Name" required className="input" />
      <input name="email" placeholder="Email" required className="input" />
      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="input"
      />
      <button className="w-full bg-primary text-white py-2 rounded">
        Register
      </button>
    </form>
  );
};

export default Register;
