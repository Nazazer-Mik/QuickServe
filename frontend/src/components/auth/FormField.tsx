import ErrorWrapper from "./ErrorWrapper";
import { Input } from "../retroui/Input";
import { Label } from "../retroui/Label";
import { capitilize } from "@/utils";
import type { HTMLInputTypeAttribute } from "react";
import type { FieldValues } from "react-hook-form";

interface FormFieldProps {
  title: string;
  id: string;
  type: HTMLInputTypeAttribute;
  placeholder?: string;
  error?: string;
  options: FieldValues;
}

export default function FormField({
  title,
  type,
  id,
  placeholder,
  error,
  options,
}: FormFieldProps) {
  return (
    <div className="mb-3">
      <Label htmlFor={id}>{title}</Label>
      <Input
        type={type}
        id={id}
        placeholder={placeholder}
        aria-invalid={!!error}
        {...options}
      />
      <ErrorWrapper>{capitilize(error)}</ErrorWrapper>
    </div>
  );
}
