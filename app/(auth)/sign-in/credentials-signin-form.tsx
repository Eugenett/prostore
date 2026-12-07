'use client';

import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { signInWithCredentials } from "@/lib/actions/user.actions";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { useSearchParams } from 'next/navigation';



const SignInButton = () => {
  const { pending } = useFormStatus();

  return (
    
    <Button type="submit" disabled={pending} className='w-full' variant='default'>
      {pending ? 'Signing In...' : 'Sign In with credentials'}
    </Button>
  );
};


const CredentialsSignInForm = () => {

    const [data, action] = useActionState(signInWithCredentials, {
        message: '',
        success: false,
    });

    const searchParams = useSearchParams();
    const callbackUrl = searchParams.get('callbackUrl') || '/';


    return ( 
    <form action={action}>
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
        <div className="space-y-6">
            <div>
                <Label htmlFor="email" className="mb-1">
                    Email
                </Label>
                <Input id="email" name="email" type="email" required/>
            </div>

            <div>
                <Label htmlFor="password" className="mb-1">
                    Password
                </Label>
                <Input id="password" name="password" type="password" required/>
            </div>

            <div>
                <SignInButton />

                {data && !data.success && (
                    <div className='text-center text-destructive'>{data.message}</div>)
                }
            </div>

        

            <div className='text-sm text-center text-muted-foreground'>
                Don&apos;t have an account?{' '}
                <Link target='_self' className='shimmer-color-blue-500 hover:shimmer-color-blue-300 underline hover:no-underline' href='/sign-up'>
                    Sign Up
                </Link>
            </div>

        </div>
    </form> );
}
 
export default CredentialsSignInForm;