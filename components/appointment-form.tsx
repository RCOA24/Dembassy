"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { services } from "../lib/site";
import appointmentOptions from "../public/api/appointment-options.json";
import englishMessages from "../messages/en.json";

type ApiResponse = { ok: boolean; message: string };
type ActiveRequest = { controller: AbortController; timer: ReturnType<typeof setTimeout>; cancelled: boolean; timedOut: boolean };

function isApiResponse(value: unknown): value is ApiResponse {
  if (typeof value !== "object" || value === null) return false;
  const response = value as Record<string, unknown>;
  return typeof response.ok === "boolean" && typeof response.message === "string" && response.message.length > 0;
}

export function AppointmentForm() {
  const tr = useTranslations("appointmentForm");
  const content = useTranslations("serviceContent");
  const errors = useTranslations("appointmentErrors");
  const [service, setService] = useState("");
  const [minimumDate, setMinimumDate] = useState("");
  const [sending, setSending] = useState(false);
  const submitting = useRef(false);
  const activeRequest = useRef<ActiveRequest | null>(null);
  const [result, setResult] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    const selected = new URLSearchParams(window.location.search).get("service");
    if (services.some((item) => item.name === selected)) setService(selected ?? "");
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Cayman", year: "numeric", month: "2-digit", day: "2-digit",
    }).formatToParts(new Date());
    const part = (type: Intl.DateTimeFormatPartTypes) => parts.find((item) => item.type === type)?.value ?? "";
    setMinimumDate(`${part("year")}-${part("month")}-${part("day")}`);
  }, []);

  useEffect(() => () => {
    const request = activeRequest.current;
    if (request) {
      request.cancelled = true;
      clearTimeout(request.timer);
      request.controller.abort();
    }
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const field = (name: string) => String(formData.get(name) ?? "");
    const data = {
      name: field("name"), email: field("email"), service: field("service"),
      date: field("date"), time: field("time"), message: field("message"), website: field("website"),
    };
    submitting.current = true;
    setSending(true);
    setResult(null);
    const controller = new AbortController();
    const request: ActiveRequest = {
      controller,
      cancelled: false,
      timedOut: false,
      timer: setTimeout(() => {
        request.timedOut = true;
        controller.abort();
      }, 30_000),
    };
    activeRequest.current = request;

    try {
      const response = await fetch("/api/appointment.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        signal: controller.signal,
      });
      const payload: unknown = await response.json().catch((error: unknown) => {
        if (controller.signal.aborted) throw error;
        return null;
      });
      if (request.cancelled) return;
      if (request.timedOut) throw new DOMException("Request timed out", "AbortError");
      if (!isApiResponse(payload) || payload.ok !== response.ok) {
        throw new Error(tr("unexpected"));
      }
      if (!response.ok) {
        const key = Object.entries(englishMessages.appointmentErrors).find(([, message]) => message === payload.message)?.[0];
        throw new Error(key ? errors(key) : payload.message);
      }

      form.reset();
      setService("");
      setResult({ ok: true, message: tr("success") });
    } catch (error) {
      if (!request.cancelled) {
        setResult({
          ok: false,
          message: request.timedOut ? tr("timeout") :
            error instanceof TypeError ? tr("connection") :
              error instanceof Error ? error.message : tr("failed"),
        });
      }
    } finally {
      clearTimeout(request.timer);
      if (!request.cancelled) setSending(false);
      submitting.current = false;
      if (activeRequest.current === request) activeRequest.current = null;
    }
  }

  return (
    <form id="appointment-form" className="form-panel" onSubmit={submit}>
      <h2>{tr("requestAnAppointment")}</h2>
      <p>{tr("sendYourRequestTo")}</p>
      <div className="form-row">
        <label>
          {tr("yourName")}<input required name="name" autoComplete="name" placeholder={tr("fullName")} maxLength={120} />
        </label>
        <label>
          {tr("emailAddress")}<input required name="email" type="email" autoComplete="email" placeholder={tr("youExampleCom")} maxLength={254} />
        </label>
      </div>
      <label>
        {tr("whatCanWeHelp")}<select name="service" id="appointment-service" required value={service} onChange={(event) => setService(event.target.value)}>
          <option value="">{tr("chooseAService")}</option>
          {services.map((item) => (
            <option key={item.slug} value={item.name}>
              {/\bservices$/i.test(item.name) ? content(`${item.slug}.name`) : tr("serviceSuffix", {name: content(`${item.slug}.name`)})}
            </option>
          ))}
          <option value={appointmentOptions.otherService}>{tr("other")}</option>
        </select>
      </label>
      <div className="form-row">
        <label>
          {tr("preferredDate")}<input name="date" type="date" required min={minimumDate || undefined} />
        </label>
        <label>
          {tr("preferredTimeOfDay")}<select name="time">
            {appointmentOptions.times.map((time, index) => <option key={time} value={time}>{tr(index === 0 ? "morning" : "afternoon")}</option>)}
          </select>
        </label>
      </div>
      <label>
        {tr("anythingYouDLike")}<span style={{ fontWeight: 400 }}>{tr("optional")}</span>
        <textarea name="message" placeholder={tr("aBriefDescriptionOf")} maxLength={3000} />
      </label>
      <div style={{ position: "absolute", left: "-10000px" }} aria-hidden="true">
        <label>{tr("leaveThisFieldEmpty")}<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <p style={{ fontSize: 11 }}>
        {tr("pleaseLeavePassportNumbers")}</p>
      <button className="button" type="submit" disabled={sending}>
        {sending ? tr("sending") : tr("send")} <span aria-hidden="true">↗</span>
      </button>
      {result && <div className="form-message" role={result.ok ? "status" : "alert"}>{result.message}</div>}
    </form>
  );
}
