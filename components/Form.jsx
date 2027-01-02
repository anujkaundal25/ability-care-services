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
 *          "placeholder" and "icon" are optional, e.g. icon: <FaPhoneAlt />
 * successMessage: shown after the form is sent
 * buttonText, buttonClass: text and look of the button
 *
 * Set NEXT_PUBLIC_FORM_ENDPOINT to send the form to a form service.
 * Without it, the form opens an email draft instead.
 */
export default function Form({
  subject,
  fields,
  successMessage = "Thank you. Your details were sent.",
  buttonText = "Submit",
  buttonClass = "rounded-lg bg-brand py-3 hover:bg-brand-dark",
}) {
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

      <button
        className={`flex cursor-pointer items-center justify-center gap-3 px-6 font-semibold text-white transition sm:col-span-2 ${buttonClass}`}
      >
        {buttonText}
      </button>
      <p role="status" className="sm:col-span-2">
        {message}
      </p>
    </form>
  );
}

function FormField({ label, type = "text", optional = false, options = [], autoComplete, placeholder, icon }) {
  const isTextarea = type === "textarea";
  const inputClass = `w-full rounded-xl border p-3 text-ink ${
    icon ? "border-[#cbd8d6] bg-[#f6f9fb] pl-12 font-normal placeholder:text-ink/65" : "border-brand/40 bg-white"
  }`;

  return (
    <label className={`font-semibold ${isTextarea ? "sm:col-span-2" : ""}`}>
      {label}
      {!optional && <span className="text-red-600"> *</span>}

      <span className="relative mt-1 block">
        {icon && (
          <span aria-hidden="true" className="absolute top-[0.95rem] left-4 text-xl text-brand">
            {icon}
          </span>
        )}
        {isTextarea ? (
          <textarea name={label} required={!optional} rows={4} placeholder={placeholder} className={`block ${inputClass}`} />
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
          <input
            name={label}
            type={type}
            required={!optional}
            autoComplete={autoComplete}
            placeholder={placeholder}
            className={inputClass}
          />
        )}
      </span>
    </label>
  );
}

function openEmailDraft(subject, values) {
  const body = Object.entries(values)
    .map(([label, value]) => `${label}: ${value}`)
    .join("\n");

  window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
