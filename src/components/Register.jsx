import { useState,useRef } from "react";

import {Link,Form, useActionData, useNavigation, useNavigate } from "react-router-dom";

import { successToast } from "./AlertComponent/Toast";
function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const formAction = useActionData();
  const navigate = useNavigation();
  const resetForm = useRef(null)
  const isSending = navigate.state === "submitting";

  const formErrors = formAction?.formErrors;
  if(formAction?.sent){
    successToast("successful")
    resetForm.current.reset()
  }


  return (
    <main className="min-h-screen bg-[#f4f6fb] p-4 text-slate-900 sm:p-6 lg:p-10">
      <div className="mx-auto grid min-h-[calc(100vh-2rem)] max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(28,39,76,0.12)] sm:min-h-[calc(100vh-3rem)] lg:grid-cols-[1.03fr_0.97fr] lg:rounded-[2.5rem]">
        <section className="relative isolate flex min-h-[250px] flex-col overflow-hidden bg-[#252c62] px-7 py-8 text-white sm:px-10 sm:py-10 lg:min-h-full lg:px-14 lg:py-12">
          <div
            aria-hidden="true"
            className="absolute -right-28 -top-36 -z-10 size-[24rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -right-12 -top-20 -z-10 size-[18rem] rounded-full border border-white/10"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-36 -left-28 -z-10 size-[24rem] rounded-full bg-violet-400/10 blur-2xl"
          />

          <a
            href="/"
            className="inline-flex w-fit items-center gap-3 rounded-lg text-lg font-bold tracking-tight text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <span className="grid size-10 place-items-center rounded-xl bg-white/12 ring-1 ring-white/15">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="size-5"
              >
                <path
                  d="M5 5.75A2.75 2.75 0 0 1 7.75 3H20v15H7.75A2.75 2.75 0 0 0 5 20.75v-15Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path
                  d="M5 6v14.75A2.25 2.25 0 0 1 7.25 18.5H20M9 7h7M9 10.5h7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            Quiz Portal
          </a>

          <div className="mt-12 max-w-lg sm:mt-16 lg:my-auto lg:py-16">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3.5 py-1.5 text-xs font-medium tracking-wide text-indigo-100">
              <span className="size-1.5 rounded-full bg-emerald-300" />
              YOUR LEARNING SPACE
            </span>
            <h1 className="mt-6 max-w-md text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]">
              Make every learning moment count.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-indigo-100/75 sm:text-base">
              Pick up where you left off, take on a new quiz, and keep moving
              toward your goals.
            </p>

            <div className="mt-8 hidden max-w-sm rounded-2xl border border-white/10 bg-white/[0.07] p-5 backdrop-blur-sm sm:block lg:mt-12">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-xl bg-amber-300/15 text-amber-200">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="size-5"
                  >
                    <path
                      d="m12 3 2.65 5.37 5.93.86-4.29 4.18 1.01 5.91L12 16.53l-5.3 2.79 1.01-5.91-4.29-4.18 5.93-.86L12 3Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    A little progress adds up
                  </p>
                  <p className="mt-1 text-xs text-indigo-100/65">
                    Your next great result starts here.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-8 hidden text-xs text-indigo-100/50 lg:block">
            A focused space for curious minds.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">
          <div className="w-full max-w-md">
            <div className="mb-9 lg:mb-10">
              <p className="text-sm font-semibold text-indigo-600">
                WELCOME BACK
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-[2.1rem]">
                Create Your Account
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Register and start improve yourself by answer the question
                correctly
              </p>
            </div>

            <Form ref={resetForm} className="space-y-5" method="post">
              <div>
                <label
                  htmlFor="login-email"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Email address
                </label>
                <div className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
                  >
                    <rect
                      x="3.5"
                      y="5"
                      width="17"
                      height="14"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="m4.5 7 7.5 5.5L19.5 7"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>

                {formErrors?.email && (
                  <span className="text-sm text-red-500">
                    {formErrors.email}
                  </span>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Password
                  </label>
                </div>
                <div className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
                  >
                    <rect
                      x="4.5"
                      y="10"
                      width="15"
                      height="11"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M8 10V7a4 4 0 1 1 8 0v3m-4 4.5v2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    id="login-password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-14 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600"
                  >
                    {showPassword ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-[18px]"
                      >
                        <path
                          d="M3 3l18 18M10.58 10.59a2 2 0 0 0 2.83 2.83"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9.88 5.09A10.8 10.8 0 0 1 12 4.88c5 0 8.5 4.62 9.5 7.12a11.9 11.9 0 0 1-2.1 3.14M6.23 6.23C3.96 7.75 2.75 10.04 2.5 12c.46 1.4 1.8 3.5 4.12 5.1A9.8 9.8 0 0 0 12 18.12c.84 0 1.62-.1 2.35-.3"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-4.5"
                      >
                        <path
                          d="M2.5 12S6 4.88 12 4.88 21.5 12 21.5 12 18 19.12 12 19.12 2.5 12 2.5 12Z"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {formErrors?.password && (
                  <span className="text-sm text-red-500">
                    {formErrors.password}
                  </span>
                )}
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="login-password"
                    className="block text-sm font-medium text-slate-700"
                  >
                    Match Password
                  </label>
                </div>
                <div className="relative">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-slate-400"
                  >
                    <rect
                      x="4.5"
                      y="10"
                      width="15"
                      height="11"
                      rx="2.5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M8 10V7a4 4 0 1 1 8 0v3m-4 4.5v2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  <input
                    id="compare-password"
                    name="password_match"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    required
                    className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-14 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600"
                  >
                    {showPassword ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-[18px]"
                      >
                        <path
                          d="M3 3l18 18M10.58 10.59a2 2 0 0 0 2.83 2.83"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                        />
                        <path
                          d="M9.88 5.09A10.8 10.8 0 0 1 12 4.88c5 0 8.5 4.62 9.5 7.12a11.9 11.9 0 0 1-2.1 3.14M6.23 6.23C3.96 7.75 2.75 10.04 2.5 12c.46 1.4 1.8 3.5 4.12 5.1A9.8 9.8 0 0 0 12 18.12c.84 0 1.62-.1 2.35-.3"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        className="size-[18px]"
                      >
                        <path
                          d="M2.5 12S6 4.88 12 4.88 21.5 12 21.5 12 18 19.12 12 19.12 2.5 12 2.5 12Z"
                          stroke="currentColor"
                          strokeWidth="1.7"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="12"
                          cy="12"
                          r="3"
                          stroke="currentColor"
                          strokeWidth="1.7"
                        />
                      </svg>
                    )}
                  </button>
                </div>

                {formErrors?.compare && (
                  <span className="text-sm text-red-500">
                    {formErrors.compare}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSending}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(79,70,229,0.2)] transition hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:translate-y-px"
              >
                {isSending ? "Creating Account" : "Register"}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="size-4"
                >
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </Form>

            <p className="mt-8 text-center text-xs leading-5 text-slate-400">
              By signing in, you agree to use your account responsibly.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Register;
