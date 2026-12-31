"use client";
import { useState, type FormEvent } from "react";

const amounts = [5000, 10000, 25000, 50000];
const purposes = ["Where it is needed most", "Research infrastructure", "Student scholarships", "Laboratory development", "Academic initiatives", "Student activities"];
const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function DonationForm({ email }: { email: string }) {
  const [choice, setChoice] = useState("10000"), [other, setOther] = useState(""), [done, setDone] = useState<{ amount: number; purpose: string; mail: string } | null>(null);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget), get = (k: string) => String(f.get(k) ?? "").trim();
    const amount = Number(choice === "other" ? other : choice);
    const body = `Name: ${get("name")}\nEmail: ${get("email")}\nTelephone: ${get("phone") || "Not given"}\nAmount: ${rupees(amount)}\nPurpose: ${get("purpose")}\nNote: ${get("note") || "None"}`;
    setDone({ amount, purpose: get("purpose"), mail: `mailto:${email}?subject=${encodeURIComponent("Supporting the Department of Physics")}&body=${encodeURIComponent(body)}` });
  };
  if (done) return <div className="donate-done" role="status"><h3>Thank you</h3><p>You chose to give {rupees(done.amount)} towards: {done.purpose.toLowerCase()}. No payment has been taken, because online payment is not open yet. Email these details to the department and the office will tell you how to give.</p>
    <div className="actions"><a className="button" href={done.mail}>Email the department</a><button className="text-button" onClick={() => setDone(null)}>Start again</button></div></div>;
  return <form className="donate" onSubmit={submit}>
    <fieldset><legend>Amount</legend><div className="amounts">{amounts.map((a) => <label key={a}><input type="radio" name="amount" value={a} checked={choice === String(a)} onChange={() => setChoice(String(a))} /><span>{rupees(a)}</span></label>)}<label><input type="radio" name="amount" value="other" checked={choice === "other"} onChange={() => setChoice("other")} /><span>Other amount</span></label></div>
      {choice === "other" && <div className="field"><label htmlFor="other">Your amount in rupees</label><input id="other" type="number" min="1" step="1" inputMode="numeric" required value={other} onChange={(e) => setOther(e.target.value)} /></div>}</fieldset>
    <div className="field"><label htmlFor="purpose">Purpose</label><select id="purpose" name="purpose">{purposes.map((x) => <option key={x}>{x}</option>)}</select></div>
    <div className="two"><div className="field"><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required /></div><div className="field"><label htmlFor="email">Email</label><input id="email" name="email" type="email" autoComplete="email" required /></div></div>
    <div className="field"><label htmlFor="phone">Telephone (optional)</label><input id="phone" name="phone" type="tel" autoComplete="tel" /></div>
    <div className="field"><label htmlFor="note">Anything else we should know (optional)</label><textarea id="note" name="note" rows={4} /></div>
    <p className="note">This form does not take payment, and this website does not store what you enter.</p><button className="button">Continue</button></form>;
}
