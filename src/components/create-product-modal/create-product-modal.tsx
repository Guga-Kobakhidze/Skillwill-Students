import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import { Controller, FormProvider, useForm } from "react-hook-form";
import { Box, TextField } from "@mui/material";
import createProduct from "../../service/products/create-product";

interface ResponsiveDialogProps {
  setIsCreated: (isCreated: boolean) => void;
}

export default function ResponsiveDialog({
  setIsCreated,
}: ResponsiveDialogProps) {
  const [open, setOpen] = React.useState(false);
  const { breakpoints } = useTheme();
  const fullScreen = useMediaQuery(breakpoints.down("md"));

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const methods = useForm({
    defaultValues: {
      name: "",
      price: "",
    },
  });

  const { handleSubmit } = methods;

  const submit = handleSubmit((data: any) => {
    createProduct(data).then((response) => {
      if (response) {
        setIsCreated(true);
        handleClose();
      }
    });
  });

  return (
    <React.Fragment>
      <Button variant="outlined" onClick={handleClickOpen}>
        Open responsive dialog
      </Button>
      <Dialog
        fullScreen={fullScreen}
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
        maxWidth="md"
        fullWidth
      >
        <DialogTitle color="primary" id="responsive-dialog-title">
          Create Product
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <FormProvider {...methods}>
              <Box
                component="form"
                onSubmit={submit}
                noValidate
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                <Controller
                  name="name"
                  render={({ field }) => {
                    return (
                      <TextField
                        {...field}
                        fullWidth
                        label="Enter Product Name"
                        placeholder="Product Name"
                      />
                    );
                  }}
                />
                <Controller
                  name="price"
                  render={({ field }) => {
                    return (
                      <TextField
                        {...field}
                        type="number"
                        fullWidth
                        label="Enter Product Price"
                        placeholder="Product Price"
                      />
                    );
                  }}
                />
              </Box>
            </FormProvider>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose}>
            close
          </Button>
          <Button onClick={submit} autoFocus>
            save
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
