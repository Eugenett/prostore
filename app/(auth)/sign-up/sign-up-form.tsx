'use client';

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { signUp } from "@/lib/actions/user.actions";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { useSearchParams } from 'next/navigation';


const SignUpButton = () => {
  const { pending } = useFormStatus();

  return (
    
    <Button type="submit" disabled={pending} className='w-full' variant='default'>
      {pending ? 'Submitting...' : 'Sign Up'}
    </Button>
  );
};


const SignUpForm = () => {

    const [data, action] = useActionState(signUp, {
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
                <Label htmlFor="name" className="mb-1">
                    Name
                </Label>
                <Input id="name" name="name" type="text" />
            </div>

            <div>
                <Label htmlFor="email" className="mb-1">
                    Email
                </Label>
                <Input id="email" name="email" type="email" />
            </div>

            <div>
                <Label htmlFor="password" className="mb-1">
                    Password
                </Label>
                <Input id="password" name="password" type="password" required/>
            </div>

            <div>
                <Label htmlFor="confirmPassword" className="mb-1">
                    Confirm Password
                </Label>
                <Input id="confirmPassword" name="confirmPassword" type="password" required/>
            </div>

            <div>
                <SignUpButton />

                {data && !data.success && (
                    <div className='text-center text-destructive'>{data.message}</div>)
                }
            </div>

        

            <div className='text-sm text-center text-muted-foreground'>
                Already have an account?{' '}
                <Link target='_self' className='shimmer-color-blue-500 hover:shimmer-color-blue-300 underline hover:no-underline' href='/sign-in'>
                    Sign In
                </Link>
            </div>

        </div>
    </form> );
}
 
export default SignUpForm;