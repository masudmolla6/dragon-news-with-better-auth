"use client";
import Image from "next/image";
import Link from "next/link";
import user from "@/assets/user.png";
import NavLink from "./NavLink";
import { authClient } from "@/lib/auth-client";

const Navbar = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  // console.log("session => ", session, isPending);

  const navItems = (
    <>
      <li>
        <NavLink href={"/"}>Home</NavLink>
      </li>
      <li>
        <NavLink href={"/about"}>About</NavLink>
      </li>
      <li>
        <NavLink href={"/career"} className={"text-yellow-500"}>
          Career
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="container mx-auto grid grid-cols-12 items-center gap-4 mt-6 px-2">
      {/* Nav items */}
      <div className=" grid col-span-11 justify-center items-center">
        <ul className="flex items-center justify-between gap-3 text-gray-700">
          {navItems}
        </ul>
      </div>

      {/* User image ও Login button */}
      { isPending ? <h2>Loading<span className="loading loading-dots loading-xl"></span></h2> : user ?
        (<div className="col-span-1 flex items-center justify-end gap-3">
          <h2>Hey,{user?.name}</h2>
          <Image
            src={user?.image || user}
            alt="User Logo"
            width={60}
            height={60}
            className="rounded-full"
          />
          <button onClick={async()=> await authClient.signOut()} className="btn bg-purple-500 text-white">Logout</button>
        </div>):(<Link href="/login" className="btn bg-purple-500 text-white">
            Login
          </Link>)
      }
    </div>
  );
};

export default Navbar;
