import { auth } from "@/auth";
import { connection } from 'next/server';
import { Suspense } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { signOutFn } from "@/lib/actions/user.actions";

const UserData = async () => {

    await connection();
    
    const session = await auth();


    if (!session) {
        return (
            <Link href="/sign-in"
                className={ buttonVariants({variant: 'default'})}>
                    <UserIcon />          
                Sign In
            </Link>
        );
    } else {
        
        return (
        <DropdownMenu>
            <DropdownMenuTrigger render={
                <Button
                    variant="ghost"
                    size="icon"
                    className="ml-2 rounded-full bg-gray-300"
                    aria-label="Open user menu"
                    />
            }>
                <UserIcon />  
            </DropdownMenuTrigger>
            <DropdownMenuContent className='w-56'>
                <DropdownMenuGroup>
                <DropdownMenuLabel>
                    <strong className="shimmer-color-black">My Account</strong>
                   <DropdownMenuSeparator />
                    <div className='flex flex-col space-y-1'>
                        <p className='text-sm font-medium leading-none'>
                            Hello, {session.user?.name}
                        </p>
                        <p className='text-xs leading-none text-muted-foreground'>
                            {session.user?.email}
                        </p>
                    </div>
                </DropdownMenuLabel>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                
                    <form action={signOutFn}>
                        <DropdownMenuItem
                            nativeButton={true}
                            render={
                            <button
                                type="submit"
                                className="w-full cursor-pointer"
                            />
                            }
                        >
                            Sign Out
                        </DropdownMenuItem>
                    </form>
                
                </DropdownMenuGroup>
            </DropdownMenuContent>
            </DropdownMenu>
        )
    }

}


const UserButtonComponent = () => {
    
    return (<>
    <Suspense fallback="Loading user data...">
        <UserData />
    </Suspense>
    </> );
}
 
export default UserButtonComponent;