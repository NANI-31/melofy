interface Props {
  title: string;
  children: React.ReactNode;
}

const HomeSection = ({ title, children }: Props) => {
  return (
    <section>
      <h2 className="text-xl font-semibold mb-4">{title}</h2>
      {children}
    </section>
  );
};

export default HomeSection;
