import { Box } from "@mui/material";
import { FormProvider, useForm } from "react-hook-form";
import type { IProductData } from "../../../service/products/product.types";
import TextFieldElement from "../../../shared/text-field-element";

interface CreateProductFormProps {
  onSubmit: (data: Pick<IProductData, "name" | "price">) => void;
}

const CreateProductForm = ({ onSubmit }: CreateProductFormProps) => {
  const methods = useForm({
    defaultValues: {
      name: "",
      price: "",
    },
  });

  const { handleSubmit } = methods;

  const submit = handleSubmit((data: Pick<IProductData, "name" | "price">) => {
    onSubmit(data);
  });

  return (
    <Box sx={{ pt: 2 }}>
      <FormProvider {...methods}>
        <Box
          component="form"
          id="create-product-form"
          onSubmit={submit}
          noValidate
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          <TextFieldElement
            name="name"
            label="Enter Product Name"
            type="text"
          />
          <TextFieldElement
            name="price"
            label="Enter Product Price"
            type="number"
          />
        </Box>
      </FormProvider>
    </Box>
  );
};

export default CreateProductForm;
