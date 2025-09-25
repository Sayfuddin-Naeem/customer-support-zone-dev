import React from 'react';
import logo from '../../../assets/images/logo.webp';
import Button from '../../shared/Button';
import List from '../../shared/List';

function NavMenu({className = ''}){
    return(
        <>
            <ul className={`flex gap-13 items-center ${className}`}>
              <List listName={"Home"} className={"text-dark-02"}></List>
              <List listName={"FAQ"} className={"text-dark-02"}></List>
              <List listName={"Changelog"} className={"text-dark-02"}></List>
              <List listName={"Blog"} className={"text-dark-02"}></List>
              <List listName={"Download"} className={"text-dark-02"}></List>
              <List listName={"Contact"} className={"text-dark-02"}></List>
              <Button btnName={"+ New Ticket"} className={"bg-gradient px-[1.6rem] py-[1.2rem] rounded-[0.4rem] text-white font-semibold text-[1.6rem]"}></Button>
            </ul>
        </>
    );
};

export function NavLogo(){
    return (
        <div className="flex gap-4 items-center">
            <figure>
                <img src={logo} alt="Customer Support Zone logo" className="w-8 lg:w-15 h-10 lg:h-20" />
            </figure>
            <h1 className="text-dark-01 font-bold text-[1.8rem] lg:text-[2.4rem]"> Ticket System</h1>
        </div>
    );
};

export default NavMenu;