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

const formSchema = z.object({
  name: z.string().trim().min(1, "Name required"),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(8, "Your password must contain 8 characters"),
});

export const ForgotPasswordCard = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "", // zod resolver is needed to connect it with the schema
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log({ values });
  };
  return (
    <Card className="w-full h-full md:w-[487px] border-none shadow-lg">
      <CardHeader className="flex flex-col items-center justify-center text-center p-7 r">
        <CardTitle className="align-middle text-2xl ">
          Forgot Password
          <div className="text-sm mt-2 text-gray-500">
            Enter your email and we'll send a link to reset your password
          </div>
        </CardTitle>
      </CardHeader>
      <div className="px-7">
        <DottedSeparator />
      </div>
      <CardContent className="p-7">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      placeholder="Enter email address"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button disabled={false} size="lg" className="w-full">
              Send reset link
            </Button>
          </form>
        </Form>
      </CardContent>
      <div className="px-7">
        <DottedSeparator />
      </div>

      <CardContent className="p-2 flex flex-col gap-y-2 ">
        <Link href="/login" className="mt-1.5 self-center">
          <span className=" text-blue-800 hover:underline">Back to login</span>
        </Link>{" "}
      </CardContent>
      <div className="py-1"></div>
    </Card>
  );
};
