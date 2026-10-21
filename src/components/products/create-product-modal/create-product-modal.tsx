import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles";
import type { IProductData } from "../../../service/products/product.types";
import CreateProductForm from "./create-product-form";
import useCreateProduct from "../useCreateProduct";

export default function ResponsiveDialog() {
  const [open, setOpen] = React.useState(false);
  const { breakpoints } = useTheme();
  const fullScreen = useMediaQuery(breakpoints.down("md"));

  const { createProduct, isCreatingProduct } = useCreateProduct();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const submit = (data: Pick<IProductData, "name" | "price">) => {
    createProduct(data, {
      onSuccess: handleClose,
    });
  };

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
          <CreateProductForm onSubmit={submit} />
        </DialogContent>
        <DialogActions>
          <Button autoFocus onClick={handleClose} disabled={isCreatingProduct}>
            close
          </Button>
          <Button
            type="submit"
            form="create-product-form"
            autoFocus
            disabled={isCreatingProduct}
          >
            save
          </Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}
