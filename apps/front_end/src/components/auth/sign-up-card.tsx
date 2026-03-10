"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { DottedSeparator } from "@/components/ui/dotted-separator";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import {
  Form,
  FormItem,
  FormField,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Agent } from "http";

const formSchema = z.object({
  name: z.string().trim().optional(),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, "Your password must contain 8 characters"),
  agencyCode: z.string().min(1, "Agency code required"),
});

export const SignUpCard = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    // no manually written interface, Zod infers it from the formSchema
    resolver: zodResolver(formSchema), // tells react-hook-form to use the zod schema for validation, if zod finds errors, block form submission and pass the error messages to the form state, which can be accessed via FormMessage component
    defaultValues: {
      name: "",
      email: "",
      password: "", // zod resolver is needed to connect it with the schema
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log("Form successfully submitted!");
    console.log("User Values:", values);
  };
  return (
    <Card className="w-full h-full md:w-[487px] border-none shadow-lg">
      <CardHeader className="flex flex-col items-center justify-center text-center p-7 r">
        <CardTitle className="align-middle text-2xl ">Sign Up</CardTitle>
      </CardHeader>
      <div className="px-7 mb-1">
        <DottedSeparator />
      </div>
      <CardContent className="p-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="agencyCode"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Enter agency code"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      placeholder="Enter your password"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              disabled={form.formState.isSubmitting}
              size="lg"
              className="w-full"
              type="submit"
            >
              Sign Up
            </Button>
          </form>
        </Form>
      </CardContent>

      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="p-2 flex flex-col gap-y-2 ">
        <CardDescription className="self-center">
          By signing up, you agree to our{" "}
          <Link href="/privacy">
            <span className="text-blue-800">Privacy Policy?</span>
          </Link>{" "}
          and{" "}
          <Link href="/terms">
            <span className="text-blue-800">Terms of Service?</span>
          </Link>{" "}
        </CardDescription>
        <Link href="/forgot-password" className="mt-1.5 self-center">
          <span className=" text-blue-800 hover:underline">
            Forgot Password?
          </span>
        </Link>{" "}
      </CardContent>
      <div className="py-1"></div>
    </Card>
  );
};
