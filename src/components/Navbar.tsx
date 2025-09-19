const Navbar = () => {
  return (
    <>
      <div className="flex justify-between py-3 px-10 border-b border-gray-200">
        <div className="flex gap-4 items-center">
          <img src="/dashly.svg" alt="" className="w-4 h-4" />
          <p className="text-lg font-bold">Dashly</p>
        </div>
        <div className="flex gap-8 items-center">
          <div className="bg-[#F0F2F5] p-2.5 rounded-lg flex">
            <button type="button" className="cursor-pointer">
              <img src="/dark-light.svg" alt="" />
            </button>
          </div>
          <div>
            <img src="/profile-dashly.png" alt="" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
