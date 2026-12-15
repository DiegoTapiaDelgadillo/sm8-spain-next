export interface FormProps {
  children: React.ReactNode;
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  /** Deshabilita el botón y muestra "Enviando…". */
  isSubmitting?: boolean;
}
