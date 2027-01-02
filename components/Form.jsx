"use client";

import { useState } from "react";
import { site } from "@/data/site";

/**
 * Contact form used on the Contact Us, Enrollment and Careers pages.
 *
 * subject: the email subject
 * fields:  list of inputs, e.g. { label: "Email", type: "email", optional: true }
 *          use type "textarea" for a large text box
 *          use type "select" with options: ["A", "B"] for a dropdown list
 * successMessage: shown after the form is sent
 *
 * Set NEXT_PUBLIC_FORM_ENDPOINT to send the form to a form service.
 * Without it, the form opens an email draft instead.
 */
export default function Form({ subject, fields, successMessage = "Thank you. Your details were sent." }) {
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const form = event.target;
    const values = Object.fromEntries(new FormData(form));
    const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

    if (!endpoint) {
      openEmailDraft(subject, values);
      setMessage("An email draft should now be open. Your details are not sent until you send that email.");
      return;
    }

    setMessage("Sending…");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ subject, ...values }),
      });
      if (!response.ok) throw new Error("Form service returned an error");

      setMessage(successMessage);
      form.reset();
    } catch {
      setMessage(`Sending failed. Please call ${site.phone} or try again.`);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <FormField key={field.label} {...field} />
      ))}

      <button className="cursor-pointer rounded-lg bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark sm:col-span-2">
        Submit
      </button>
      <p role="status" className="sm:col-span-2">
        {message}
      </p>
    </form>
  );
}

function FormField({ label, type = "text", optional = false, options = [], autoComplete }) {
  const isTextarea = type === "textarea";
  const inputClass = "mt-1 w-full rounded-xl border border-brand/40 bg-white p-3";

  return (
    <label className={`font-semibold ${isTextarea ? "sm:col-span-2" : ""}`}>
      {label}
      {!optional && <span className="text-red-600"> *</span>}

      {isTextarea ? (
        <textarea name={label} required={!optional} rows={4} className={inputClass} />
      ) : type === "select" ? (
        <select name={label} required={!optional} defaultValue="" className={`${inputClass} h-[3.125rem]`}>
          <option value="" disabled>
            Please select
          </option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input name={label} type={type} required={!optional} autoComplete={autoComplete} className={inputClass} />
      )}
    </label>
  );
}

function openEmailDraft(subject, values) {
  const body = Object.entries(values)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
