import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { StyledTableCell, StyledTableRow } from "./product-table.styles";
import { columns, createProduct } from "./product-table.config";
import { useEffect, useState } from "react";
import getProducts from "../../service/products/get-products";

interface ProductTableProps {
  isCreated: boolean;
  setIsCreated: (isCreated: boolean) => void;
}

const ProductTable = ({ isCreated, setIsCreated }: ProductTableProps) => {
  const [productsList, setProductsList] = useState([]);

  useEffect(() => {
    if (isCreated) {
      setIsCreated(false);
      return;
    }
    getProducts().then((p) => {
      const products = p?.map((pr: any) => {
        return createProduct(pr.id, { ...pr.data });
      });
      setProductsList(products || []);
    });
  }, [isCreated, setIsCreated]);

  return (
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
          {productsList?.map((row: any) => (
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
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductTable;
