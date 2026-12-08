'use server';

import { isRedirectError } from "next/dist/client/components/redirect-error";
import { signIn, signOut } from "@/auth";
import { signInSchema, signUpSchema } from "../validator";
import { hashSync } from "bcrypt-ts-edge";
import { prisma } from "../prisma";
import { formattingErros } from "../utils";

// Sign in the user with credentials
export async function signInWithCredentials(
  prevState: unknown,
  formData: FormData
) {
  try {
    const user = signInSchema.parse({
      email: formData.get('email'),
      password: formData.get('password'),
    });

    await signIn('credentials', user);

    return { success: true, message: 'Signed in successfully' };
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    return { success: false, message: 'Invalid email or password' };
  }
}

// Sign the user out
export async function signOutFn () {
  await signOut();
}

// Sign Up the user
export async function signUp(prevState: unknown, formData: FormData) {
  try {
    
    const user = signUpSchema.parse({
      name: formData.get('name'),
      email: formData.get('email'),
      password: formData.get('password'),
      confirmPassword: formData.get('confirmPassword')
    })

    const plainPassword = user.password;

    user.password = hashSync(user.password)

    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: user.password
      }
    })

    await signIn('credentials', {
      email: user.email,
      password: plainPassword
    })

    return {
      success: true,
      message: 'New user created successfully'
    }

  } catch (error) { 

    if (isRedirectError(error)) {
      throw error
    }

    return {
      success: false,
      message: formattingErros(error)
    }
  }
}