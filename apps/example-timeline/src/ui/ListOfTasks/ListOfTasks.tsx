import {
  Card,
  CardContent,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { Delete } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import { tasksSlice } from "../../features/tasks/tasksSlice";
import styled from "styled-components";

export const ListOfTasks = () => {
  const tasks = useAppSelector((s) => s.tasks.tasks);
  const dispatch = useAppDispatch();
  return (
    <Card>
      <CardContent>
        <div style={{ height: "108px" }}></div>
        <TableContainer component={Paper}>
          <Table
            stickyHeader
            sx={{ minWidth: 100 }}
            size="small"
            aria-label="a dense table"
          >
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {tasks.map((t) => (
                <StyledTableRow
                  key={t.id}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <StyledTableCell>{t.title}</StyledTableCell>
                  <StyledTableCell>{t.duration}</StyledTableCell>
                  <StyledTableCell>{t.startDate}</StyledTableCell>
                  <StyledTableCell>{t.endDate}</StyledTableCell>
                  {/*<StyledTableCell>*/}
                  {/*  <IconButton*/}
                  {/*    size={"small"}*/}
                  {/*    onClick={() => {*/}
                  {/*      dispatch(tasksSlice.actions.remove(t));*/}
                  {/*    }}*/}
                  {/*  >*/}
                  {/*    <Delete />*/}
                  {/*  </IconButton>*/}
                  {/*</StyledTableCell>*/}
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
};

const StyledTableRow = styled(TableRow)`
  font-family: sans-serif;
  line-height: 16px !important;
  padding: 4px;
  font-size: 10px;
  overflow: hidden;
  td {
    font-family: sans-serif;
    padding: 2px;
  }
`;
const StyledTableCell = styled(TableCell)`
  padding: 0;
  td {
    padding: 0;
  }
  line-height: 16px !important;

  font-size: 10px;
  overflow: hidden;
`;
