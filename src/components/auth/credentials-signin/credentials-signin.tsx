"use client";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import SigninForm from "@/components/auth/credentials-signin/signin-form";
import Image from "next/image";
import Link from "next/link";
import { MoveLeft, Info } from "lucide-react";
import { useSearchParams } from "next/navigation";
const CredentialsSignin = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || null;

  return (
    <div className="container flex items-center mx-auto px-4 py-6 sm:px-6 md:px-8 lg:px-10 justify-center  w-full h-screen">
      <Card className="w-full md:w-[50%] mx-auto max-h-[90vh] overflow-auto">
        <CardHeader>
          <Link
            href="/"
            className="flex gap-2 items-center mb-5 font-medium text-sm text-primary "
          >
            <MoveLeft className="w-5 h-5" /> Go back to website
          </Link>
          <div className="flex flex-col-reverse lg:flex-row gap-5 lg:gap-10 items-center justify-between">
            <div className="space-y-2 text-center lg:text-left">
              <CardTitle>Sign in</CardTitle>
              <CardDescription>
                Sign into your account to continue
              </CardDescription>
            </div>
            <Image
              className="invert brightness-0"
              src="/next.svg"
              alt="logo"
              width={150}
              height={100}
            />
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-5 rounded-lg border bg-muted/50 p-4">
            <div className="flex items-center gap-2">
              <Info className="h-4 w-4 text-primary" />

              <h3 className="text-sm font-semibold">Try Demo Account</h3>
            </div>

            <p className="mt-2 text-xs text-muted-foreground">
              Use the credentials below to explore the application.
            </p>

            <div className="mt-3 space-y-1 text-sm">
              <p className="break-all">
                <span className="font-semibold">Email: </span>
                sonamittal285@gmail.com
              </p>

              <p>
                <span className="font-semibold">Password: </span>
                123456sona
              </p>
            </div>
          </div>
          {/* Signin Form */}
          <SigninForm />
          <p className="text-sm mt-5 ">
            Already have an account?{" "}
            <Link
              className="font-medium"
              href={`/auth/signup${
                callbackUrl ? `?callbackUrl=${callbackUrl}` : ""
              }`}
            >
              Signup
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};
export default CredentialsSignin;

// demo email and password
// email: demo@example.com
// password: password
