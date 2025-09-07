"use client";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { MdFileDownload} from "react-icons/md"
import { CiMenuFries } from "react-icons/ci";
import NavLinks from "./NavLinks";
const Header = () => {
  return (
    <header className="lg:hidden absolute z-40 top-3 right-0">
      <div className="container mx-auto">
        <div>
          <Sheet>
            <SheetTrigger className="text-white">
              <CiMenuFries className="text-accent" size={25} />
            </SheetTrigger>
            <SheetContent
              className="bg-primary border-0 flex flex-col justify-between items-center pt-16 pb-20"
              side="left"
            >
              <SheetHeader>
                <SheetDescription className="sr-only">
                  Navigation Menu
                </SheetDescription>
              </SheetHeader>
              <NavLinks containerstyle="flex flex-col gap-8 max-w-[100px]" />
              <div>
                <button className="btn btn-lg btn-tertiary mb-5">
                  <div className="flex gap-3 items-center">
                    <span>Download CV</span>
                    <MdFileDownload className="text-xl" />
                  </div>
                </button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
