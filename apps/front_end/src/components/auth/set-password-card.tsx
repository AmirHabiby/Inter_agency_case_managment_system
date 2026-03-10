"use client";

import Link from "next/link";
import { useState } from "react";
import { DottedSeparator } from "../ui/dotted-separator";

export default function SetPasswordCard() {
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) return;
    // TODO: submit new password for invited user (e.g. token from query)
  }

  return (
    <div className="flex flex-col mx-auto w-full max-w-md rounded-2xl bg-white p-8 shadow-lg border border-gray-100">
      <h1 className="text-xl self-center font-semibold text-black mb-2">
        Set your password
      </h1>
      <p className="text-sm text-black/80 mb-6">
        You were invited by system admin. Choose a password to finish setting up
        your account.
      </p>

      <div className="px-7 mt-3 mb-7">
        <DottedSeparator />
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="password"
            className="block text-sm font-medium text-black mb-1"
          >
            New password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="w-full rounded-lg border border-black/30 px-3 py-2 text-black placeholder:text-black/60 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="••••••••"
          />
        </div>
        <div>
          <label
            htmlFor="confirm"
            className="block text-sm font-medium text-black mb-1"
          >
            Confirm password
          </label>
          <input
            id="confirm"
            type="password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
            minLength={8}
            className="w-full rounded-lg border border-black/30 px-3 py-2 text-black placeholder:text-black/60 focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="••••••••"
          />
          {password && confirm && password !== confirm && (
            <p className="mt-1 text-sm text-black">Passwords do not match.</p>
          )}
        </div>
        <button
          type="submit"
          disabled={password !== confirm || !password}
          className="w-full rounded-lg bg-black px-4 py-2.5 font-medium text-white hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Set password
        </button>
      </form>
      <div className="px-7 mt-10 mb-4">
        <DottedSeparator />
      </div>
      <p className="mt-4 text-center text-sm text-black/80">
        <Link href="/login" className="text-blue-800 hover:underline text-lg">
          Back to sign up
        </Link>
      </p>
    </div>
  );
}
