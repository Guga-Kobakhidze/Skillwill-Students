import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { StyledTableCell, StyledTableRow } from "./product-table.styles";
import { columns } from "./product-table.config";
import React from "react";
import type { IProductData } from "../../service/products/product.types";
import { useProduct } from "../../context/ProductContext.config";

const ProductTable = () => {
  const { products } = useProduct();

  return (
    <React.Fragment>
      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <StyledTableCell key={column.label} align={column.align}>
                  {column.label}
                </StyledTableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {products?.map((row: IProductData) => (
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
                  {row.price + " " + (row.currency || "USD")}
                </StyledTableCell>
              </StyledTableRow>
            )) || []}
          </TableBody>
        </Table>
      </TableContainer>
    </React.Fragment>
  );
};

export default ProductTable;
