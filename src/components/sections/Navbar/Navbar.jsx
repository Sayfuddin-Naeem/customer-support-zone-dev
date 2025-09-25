import logo from '../../../assets/images/logo.webp';
import Button from '../../shared/Button';
import List from '../../shared/List';

function Navbar() {

  return (
    <nav className="px-32 py-[1.6rem] border border-gray-200 flex justify-between items-center">
      <div className="flex gap-4 items-center">
        <figure>
          <img src={logo} alt="Customer Support Zone logo" className="w-15 h-20" />
        </figure>
        <h1 className="text-dark-01 font-bold text-[2.4rem]"> — Ticket System</h1>
      </div>
      <ul className="flex gap-13 items-center">
        <List listName={"Home"} className={"text-dark-02"}></List>
        <List listName={"FAQ"} className={"text-dark-02"}></List>
        <List listName={"Changelog"} className={"text-dark-02"}></List>
        <List listName={"Blog"} className={"text-dark-02"}></List>
        <List listName={"Download"} className={"text-dark-02"}></List>
        <List listName={"Contact"} className={"text-dark-02"}></List>
        <Button btnName={"+ New Ticket"} className={"bg-gradient-01 px-[1.6rem] py-[1.2rem] rounded-[0.4rem] text-white font-medium"}></Button>
      </ul>
    </nav>
  )
};

export default Navbar;
