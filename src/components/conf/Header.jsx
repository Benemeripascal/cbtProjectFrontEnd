import React from "react";

function Header() {
  function navbarfun() {
    document.querySelector(".sidebar").classList.toggle("activebar");
    // navbar.current.classList.toggle("activebar");
  }
  return (
    <header className=" sticky top-0 h-18 bg-slate-900 text-white flex items-center justify-between px-5 sm:px-8  w-full z-50">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-500 flex items-center justify-center">
          <span className="text-xl font-bold">Q</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-bold">Quiz Master</h1>
      </div>

      <div className="flex items-center gap-2">
        <i onClick={navbarfun} className=" fa fa-bars"></i>
        <span className="hidden sm:block">Hi, User</span>
      </div>
    </header>
  );
}

export default Header;
