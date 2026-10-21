import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { StyledTableCell, StyledTableRow } from "./product-table.styles";
import { columns } from "./product-table.config";
import React from "react";
import { useTranslation } from "react-i18next";
import useProductList from "../useProductList";
import { Button } from "@mui/material";
import useDeleteProduct from "../useDeleteProduct";

const ActionsCell = ({ id }: { id: string }) => {
  const { t } = useTranslation();
  const { deleteProduct, isDeletingProduct } = useDeleteProduct();

  const handleDelete = () => {
    deleteProduct(id);
  };

  return (
    <StyledTableCell align="center">
      <Button
        variant="contained"
        color="error"
        onClick={handleDelete}
        disabled={isDeletingProduct}
      >
        {isDeletingProduct ? t("deleting") : t("delete")}
      </Button>
    </StyledTableCell>
  );
};

const ProductTable = () => {
  const { t } = useTranslation();
  const { products } = useProductList();

  return (
    <React.Fragment>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <StyledTableCell key={column.label} align={column.align}>
                  {t(`table.${column.label}`)}
                </StyledTableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {products?.map((row) => (
              <StyledTableRow key={row.id}>
                <StyledTableCell component="th" scope="row">
                  {row.name ?? "-"}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {row.category ?? "-"}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {row.brand ?? "-"}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {row.inStock ? "Yes" : "No"}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {row.isPopular ? "Yes" : "No"}
                </StyledTableCell>
                <StyledTableCell align="center">
                  {t("price_with_currency", { price: row.price })}
                </StyledTableCell>
                <ActionsCell id={row.id ?? ""} />
              </StyledTableRow>
            )) || []}
          </TableBody>
        </Table>
      </TableContainer>
    </React.Fragment>
  );
};

export default ProductTable;
