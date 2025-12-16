const Footer = () => {
  return (
    <footer className="border-t border-primary py-4 text-center text-xs">
      <p style={{ fontFamily: "var(--font-body)" }}>
        © {new Date().getFullYear()} MusicFlow — Built with MERN Stack
      </p>
    </footer>
  );
};

export default Footer;
