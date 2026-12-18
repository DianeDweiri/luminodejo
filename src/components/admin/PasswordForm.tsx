"use client";
import { useActionState } from "react";
import { changePassword } from "@/app/admin/actions";
import { Field, Notice, btnPrimary, card, input } from "@/components/admin/ui";

export default function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, {} as { error?: string; ok?: boolean });
  return (
    <form action={action} className={`${card} flex max-w-md flex-col gap-4 p-5`}>
      {state?.error && <Notice tone="bad">{state.error}</Notice>}
      {state?.ok && <Notice tone="ok">Password changed.</Notice>}
      <Field label="Current password">
        <input name="current" type="password" required autoComplete="current-password" className={input} />
      </Field>
      <Field label="New password">
        <input name="next" type="password" required autoComplete="new-password" className={input} />
      </Field>
      <Field label="New password again">
        <input name="again" type="password" required autoComplete="new-password" className={input} />
      </Field>
      <button type="submit" disabled={pending} className={btnPrimary}>
        {pending ? "Saving..." : "Change password"}
      </button>
    </form>
  );
}
