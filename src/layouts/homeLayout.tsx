import NavBar from "../components/navBar";

interface LayoutProps {
  children: React.ReactNode;
}

const HomeLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="">
        <header className="border-b border-[#E9EBEE]">
            <NavBar />
        </header>
        <main className="mx-40">
            {children}
        </main>
      <footer className="bg-gray-200 p-4 text-center">© 2025</footer>
    </div>
  );
};

export default HomeLayout;