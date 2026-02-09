import { IconButton } from "@mui/material";
import { DateTime } from "luxon";
import {
  KeyboardArrowLeftTwoTone,
  KeyboardArrowRightTwoTone,
  KeyboardDoubleArrowLeftTwoTone,
  KeyboardDoubleArrowRightTwoTone,
  ZoomInTwoTone,
  ZoomOutTwoTone,
} from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "../../hooks/storeHooks";
import { updateProject } from "../../features/projects/projectsSlice";

export const TimelineControl = () => {
  const project = useAppSelector((s) => s.projects.allProjects[0]);
  const dispatch = useAppDispatch();

  const defaultDates = {
    startDate: Date.now() - 7 * 24 * 60 * 60 * 1000,
    endDate: Date.now() + 7 * 24 * 60 * 60 * 1000,
  };
  const { startDate, endDate } = project ?? defaultDates;

  const setStartDate = (date: DateTime) =>
    date && project && dispatch(updateProject({ ...project, startDate: date.toMillis() }));

  const setEndDate = (date: DateTime) =>
    date && project && dispatch(updateProject({ ...project, endDate: date.toMillis() }));

  const removeDay = (date: number, days?: number) =>
    DateTime.fromMillis(date).minus({ day: days || 1 });
  const addDay = (date: number, days?: number) =>
    DateTime.fromMillis(date).plus({ day: days || 1 });

  return (
    <>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(removeDay(startDate, 1).startOf("day"));
          setEndDate(addDay(endDate, 1).endOf("day"));
        }}
      >
        <ZoomOutTwoTone />
      </IconButton>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(addDay(startDate, 1).startOf("day"));
          setEndDate(removeDay(endDate, 1).endOf("day"));
        }}
      >
        <ZoomInTwoTone />
      </IconButton>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(removeDay(startDate, 7));
          setEndDate(removeDay(endDate, 7));
        }}
      >
        <KeyboardDoubleArrowLeftTwoTone />
      </IconButton>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(removeDay(startDate).startOf("day"));
          setEndDate(removeDay(endDate).endOf("day"));
        }}
      >
        <KeyboardArrowLeftTwoTone />
      </IconButton>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(addDay(startDate).startOf("day"));
          setEndDate(addDay(endDate).endOf("day"));
        }}
      >
        <KeyboardArrowRightTwoTone />
      </IconButton>
      <IconButton
        size={"small"}
        onClick={() => {
          setStartDate(addDay(startDate, 7));
          setEndDate(addDay(endDate, 7));
        }}
      >
        <KeyboardDoubleArrowRightTwoTone />
      </IconButton>
    </>
  );
};
