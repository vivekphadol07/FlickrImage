const Sidebar = () => {
  return (
    <>
      {/* MOBILE TOP NAVBAR */}
      <header
        className="
          sm:hidden
          fixed
          top-0
          left-0
          right-0
          h-14
          bg-gray-100
          border-b
          border-gray-300
          z-[999]
          flex
          items-center
          px-4
        "
      >
        <p className="text-base font-semibold text-gray-900">
          Home
        </p>
      </header>

      {/* DESKTOP SIDEBAR */}
      <aside
        className="
          hidden
          sm:flex
          w-48
          bg-gray-100
          min-h-screen
          px-6
          py-8
          border-r
          border-gray-200
          sticky
          top-0
        "
      >
        <p className="text-lg font-semibold text-gray-800">
          Home
        </p>
      </aside>
    </>
  );
};

export default Sidebar;
