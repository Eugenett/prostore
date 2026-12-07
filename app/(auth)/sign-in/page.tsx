import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

import CredentialsSignInForm from './credentials-signin-form';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

import Link from 'next/link';
import Image from 'next/image';


type SignInProps = {
    searchParams: Promise<{ callbackUrl?: string }>
}


async function SignInContent({ searchParams} : SignInProps ) {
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
            Sign In
          </CardTitle>

          <CardDescription className="text-center">
            Sign in to your account
          </CardDescription>
        </CardHeader>

        <CardContent>
          <CredentialsSignInForm />
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignInPage({ searchParams}: SignInProps ) {
  return (
    <Suspense fallback={<p>Checking session...</p>}>
      <SignInContent searchParams={ searchParams }/>
    </Suspense>
  );
}