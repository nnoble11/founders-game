"use client";

import { useActionState } from "react";
import { subscribe, type SubscribeState } from "@/app/actions";
import Reveal from "./Reveal";

const initialState: SubscribeState = { status: "idle" };

export default function Subscribe() {
  const [state, formAction, pending] = useActionState(subscribe, initialState);
  const error = state.status === "error" ? state.message : undefined;

  return (
    <section aria-labelledby="subscribe-heading" className="mx-auto max-w-7xl px-5 pb-24 md:px-10 md:pb-32">
      <Reveal>
        <h2 id="subscribe-heading" className="text-2xl leading-snug md:text-4xl md:leading-tight">
          Stay up to date on future events.
        </h2>

        {state.status === "success" ? (
          <p role="status" className="mt-8 text-lg text-bone/70">
            Thanks. We&apos;ll email you about the next one.
          </p>
        ) : (
          <form
            action={formAction}
            className="mt-8 flex max-w-xl flex-col gap-6 sm:flex-row sm:items-end sm:gap-8"
          >
            <div className="flex-1">
              <label htmlFor="subscribe-email" className="sr-only">
                Email
              </label>
              <input
                id="subscribe-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                defaultValue={state.email}
                placeholder="Email"
                className="field-input text-lg"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? "subscribe-error" : undefined}
              />
            </div>

            <div className="hidden" aria-hidden>
              <label>
                Company
                <input type="text" name="company" tabIndex={-1} autoComplete="off" />
              </label>
            </div>

            <button type="submit" disabled={pending} className="btn-primary self-start sm:self-auto">
              {pending ? "Sending" : "Subscribe"}
            </button>
          </form>
        )}

        {error && (
          <p id="subscribe-error" role="alert" className="mt-4 text-sm text-bone/70">
            {error}
          </p>
        )}
      </Reveal>
    </section>
  );
}
