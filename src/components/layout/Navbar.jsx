function Navbar() {
  return (
    <nav className="bg-black text-white border-b border-zinc-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-2xl font-bold">
          Tooba<span className="text-pink-500">.</span>
        </h1>

        <ul className="flex gap-8 text-sm font-medium">
          <li className="hover:text-pink-500 cursor-pointer transition-colors duration-300">
            Home
          </li>

          <li className="hover:text-pink-500 cursor-pointer transition-colors duration-300">
            About
          </li>

          <li className="hover:text-pink-500 cursor-pointer transition-colors duration-300">
            Projects
          </li>

          <li className="hover:text-pink-500 cursor-pointer transition-colors duration-300">
            Contact
          </li>
        </ul>

      </div>
    </nav>
  );
}

export default Navbar;