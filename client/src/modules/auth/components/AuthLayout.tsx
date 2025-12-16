interface Props {
  children: React.ReactNode;
}

const AuthLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#FDF6F0] p-4 font-['Manrope']">
      <div className="w-full max-w-[1000px] h-[600px] bg-[#FAF3E0] rounded-[30px] shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-5/12 relative hidden md:block">
          <div className="absolute inset-0 bg-linear-to-b from-[#8B7355]/80 to-[#4A3B2C]/90 z-10"></div>
          <img
            src="https://images.unsplash.com/photo-1516280440614-6697288d5d38?q=80&w=2070&auto=format&fit=crop"
            alt="Spa essentials with towel and soap"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
