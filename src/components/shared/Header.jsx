import Image from "next/image";
import { Suspense } from "react";
import logo from "@/assets/logo.png";
import CurrentDate from "./CurrentDate";

const Header = () => {
    return (
        <header>
            <div className="grid justify-center items-center gap-4">
                <Image
                    src={logo}
                    width={400}
                    height={300}
                    alt="Logo"
                    loading="eager"
                    className="mx-auto"
                />

                <p className="text-center">Journalism Without Fear or Favour</p>

                <Suspense fallback={<p className="text-center">Loading...<span className="loading loading-dots loading-xl"></span></p>}>
                    <CurrentDate />
                </Suspense>
            </div>
        </header>
    );
};

export default Header;