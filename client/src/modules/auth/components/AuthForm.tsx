interface AuthFormProps {
  title: string;
  onSubmit: (data: Record<string, string>) => void;
  buttonText: string;
}

const AuthForm = ({ title, onSubmit, buttonText }: AuthFormProps) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    onSubmit(Object.fromEntries(formData.entries()) as Record<string, string>);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <h2 className="text-2xl font-bold text-center">{title}</h2>
      <input name="email" placeholder="Email" required className="input" />
      <input
        name="password"
        type="password"
        placeholder="Password"
        required
        className="input"
      />
      <button className="w-full bg-primary text-white py-2 rounded">
        {buttonText}
      </button>
    </form>
  );
};

export default AuthForm;
