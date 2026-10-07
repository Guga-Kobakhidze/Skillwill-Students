import { TextField } from "@mui/material";
import { Controller, useFormContext } from "react-hook-form";

interface TextFieldElementProps {
  name: string;
  label: string;
  type: "text" | "password" | "email" | "number";
  placeholder?: string;
}

const TextFieldElement = ({
  name,
  label,
  type,
  placeholder,
}: TextFieldElementProps) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        return (
          <TextField
            {...field}
            label={label}
            placeholder={placeholder}
            type={type}
            fullWidth
            margin="normal"
            variant="outlined"
            error={!!error}
            helperText={error?.message as string}
          />
        );
      }}
    />
  );
};

export default TextFieldElement;
