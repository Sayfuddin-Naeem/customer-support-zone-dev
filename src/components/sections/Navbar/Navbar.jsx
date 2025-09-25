import navImg from '../../../assets/images/logo.png';
import dollarImg from '../../../assets/images/dollar.png';

function Navbar() {

  return (
    <>
      <div className="navbar max-w-[75%] mx-auto">
        <div className="flex-1">
          <a className="text-xl">
            <img src={navImg} alt="bpl dream xi's logo" className="" />
          </a>
        </div>
        <div className="flex gap-2 items-center">
          <span className="">6000000000</span>
          <span className="">Coin</span>
          <img src={dollarImg} alt="coin logo" className="" />
        </div>
      </div>
    </>
  )
};

export default Navbar;
