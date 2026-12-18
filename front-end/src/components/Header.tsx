import { Link } from "react-router";

const Header = () => {
  return (
    <div className="bg-[#161410]">
      <header className="w-full md:w-[737px] p-2 md:p-0 mx-auto flex items-center justify-between">
        <img src="logo.png" alt="logo-hamburgueria" />
        <Link to="/login">
          <button className="bg-[#f2daac] cursor-pointer w-[130px] h-[35px] flex items-center justify-center rounded-sm">
            ENTRAR
          </button>
        </Link>
      </header>
    </div>
  );
};

export default Header;