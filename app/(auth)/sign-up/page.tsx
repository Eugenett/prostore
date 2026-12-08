import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';


import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import Link from 'next/link';
import Image from 'next/image';
import SignUpForm from './sign-up-form';


type SignUpProps = {
    searchParams: Promise<{ callbackUrl?: string }>
}


async function SignUpContent({ searchParams} : SignUpProps ) {
  const session = await auth();

  const { callbackUrl } = await searchParams;

  if (session?.user) {
    return redirect(callbackUrl || '/');
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <Card>
        <CardHeader className="space-y-4">
          <Link href="/" className="flex-center">
            <Image
              src="/images/logo.svg"
              alt="Prostore logo"
              width={100}
              height={100}
            />
          </Link>

          <CardTitle className="text-center">
            Create an Account
          </CardTitle>

          <CardDescription className="text-center">
            Enter your information below to create your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <SignUpForm />
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignInPage({ searchParams}: SignUpProps ) {
  return (
    <Suspense fallback={<p>Checking session...</p>}>
      <SignUpContent searchParams={ searchParams }/>
    </Suspense>
  );
}