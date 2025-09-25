import logo from '../../../assets/images/logo.webp';

function Navbar() {

  return (
    <nav className="px-32 py-[1.6rem] border border-gray-200">
      <div className="flex gap-4 items-center">
        <figure>
          <img src={logo} alt="Customer Support Zone logo" className="w-15 h-20" />
        </figure>
        <h1 className="text-dark-01 font-bold text-[2.4rem]"> — Ticket System</h1>
      </div>
      <div className="">

      </div>
    </nav>
  )
};

export default Navbar;
