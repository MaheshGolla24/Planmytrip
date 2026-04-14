'use client';

import { usePlannerContext } from '@/components/PlannerContext';

export default function UserDetailsForm() {
  const { userName, setUserName, email, setEmail, phone, setPhone } = usePlannerContext();

  return (
    <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
      <div>
        <label htmlFor="userName" className="mb-2 block text-sm font-medium text-slate-700">
          Your Name
        </label>
        <input
          id="userName"
          type="text"
          value={userName}
          onChange={(event) => setUserName(event.target.value)}
          placeholder="Enter your full name"
          className="h-12 w-full rounded-xl border border-white/70 bg-white/75 px-4 text-sm text-slate-900 outline-none ring-0 transition focus:border-emerald-300 focus:bg-white"
          autoComplete="name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter your email"
          className="h-12 w-full rounded-xl border border-white/70 bg-white/75 px-4 text-sm text-slate-900 outline-none ring-0 transition focus:border-emerald-300 focus:bg-white"
          autoComplete="email"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
          Phone Number
        </label>
        <input
          id="phone"
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="Enter your phone number"
          className="h-12 w-full rounded-xl border border-white/70 bg-white/75 px-4 text-sm text-slate-900 outline-none ring-0 transition focus:border-emerald-300 focus:bg-white"
          autoComplete="tel"
        />
      </div>
    </form>
  );
}
