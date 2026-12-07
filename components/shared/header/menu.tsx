import Link from "next/link";
import ModeToggle from "./mode-toggle";
import { EllipsisVerticalIcon, ShoppingCartIcon, UserIcon } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import UserButton from "./user-button";

const Menu = () => {
    return (<div className="flex justify-end gap-3">
        <nav className="md:flex hidden w-full max-w-xs gap-1">
            <Link href="/sorted-products">Sorted Products</Link>

            <ModeToggle />

                <Link href="/cart"
                      className={ buttonVariants({variant: 'ghost'})}>
                        <ShoppingCartIcon />
                        Cart

                </Link>

                {/* <Link href="/sign-in" className={buttonVariants({variant: "default"})}>
                 <UserIcon />
                    Sign In
                </Link> */}

                <UserButton />
        </nav>
        <nav className="md:hidden">
            <Sheet>
                <SheetTrigger className="align-middle">
                    <EllipsisVerticalIcon />
                </SheetTrigger>
                <SheetContent className="flex flex-column items-start p-5">
                    <SheetTitle>Menu</SheetTitle>
                    <ModeToggle />
                    <Link href="/cart"
                      className={ buttonVariants({variant: 'ghost'})}>
                        <ShoppingCartIcon />
                        Cart

                </Link>

                {/* <Link href="/sign-in" className={buttonVariants({variant: "default"})}>
                 <UserIcon />
                    Sign In
                </Link> */}
                <UserButton />
                </SheetContent>
            </Sheet>
        </nav>

    </div>);
}
 
export default Menu;