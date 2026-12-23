"use client";
import { Printer } from "lucide-react";

export function CvPrintButton() {
  return <button className="quiet-button" type="button" onClick={() => window.print()}>Print <Printer size={18} aria-hidden="true" /></button>;
}
