import { Label } from '@/components/ui/label';

type FormFieldProps = {
  htmlFor: string;
  label: string;
  helperText?: string;
  children: React.ReactNode;
};

export function FormField({ htmlFor, label, helperText, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {helperText ? <p className="text-xs text-muted-foreground">{helperText}</p> : null}
    </div>
  );
}
