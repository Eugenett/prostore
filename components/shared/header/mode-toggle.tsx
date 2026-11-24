'use client';

import { useState, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "next-themes";
import { 
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuCheckboxItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuGroup
} from '@/components/ui/dropdown-menu'
import { SunIcon, MoonIcon, SunMoonIcon } from "lucide-react";


const subscribe = () => () => {};

function useIsHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}


const ModeToggle = () => {
    const { theme, setTheme } = useTheme();
    const mounted = useIsHydrated();

    return ( <>
    <DropdownMenu>
        <DropdownMenuTrigger render={<Button
                variant='ghost'
            >
                {
                    !mounted || theme === 'system' ? 
                    (<SunMoonIcon />

                    )
                    : theme === 'dark' ? 
                    (
                        <MoonIcon/>
                    ) : (<SunIcon />)
                }
            </Button>}>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuGroup>
                <DropdownMenuLabel>Appearance</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuCheckboxItem checked={mounted && theme === 'system'} onClick={() => setTheme('system')}>
                System
            </DropdownMenuCheckboxItem>

            <DropdownMenuCheckboxItem checked={mounted && theme === 'light'} onClick={() => setTheme('light')}>
                Light
            </DropdownMenuCheckboxItem>

            <DropdownMenuCheckboxItem checked={mounted && theme === 'dark'} onClick={() => setTheme('dark')}>
                Dark
            </DropdownMenuCheckboxItem>

            </DropdownMenuGroup>
        </DropdownMenuContent>
    </DropdownMenu>
    </> );
}
 
export default ModeToggle;