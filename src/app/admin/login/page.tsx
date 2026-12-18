"use client";
import { useActionState } from "react";
import { login } from "../actions";
import { Field, Notice, btnPrimary, card, input } from "@/components/admin/ui";

export default function LoginPage() {
  const [state, action, pending] = useActionState(login, {} as { error?: string });
  return (
    <form action={action} className={`${card} flex flex-col gap-4 p-6`}>
      <div className="text-center">
        <div className="font-display text-5xl tracking-wide text-brand">Luminode</div>
        <div className="text-sm font-bold text-ink/60">Admin sign in</div>
      </div>
      {state?.error && <Notice tone="bad">{state.error}</Notice>}
      <Field label="Email">
        <input name="email" type="email" required autoComplete="username" className={input} />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={input} />
      </Field>
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
