// UI component types
export interface ButtonProps {
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
}

export interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  size?: "small" | "medium" | "large";
}

export interface FormFieldError {
  field: string;
  message: string;
}
