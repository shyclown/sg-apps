import { MouseEventHandler, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { DateTime } from "luxon";
import {
  RenderTimelineControl,
  RenderTasks,
  useTimelineData,
} from "@shyclown/sg-gantt";
import { Form } from "./ui/Form/Form";
import styled from "styled-components";
import { useAppDispatch, useAppSelector } from "./hooks/storeHooks";
import { tasksSlice } from "./features/tasks/tasksSlice";
import { calculateTask } from "@shyclown/sg-gantt/utils/calculateTask";

import { ListOfTasks } from "./ui/ListOfTasks/ListOfTasks";
import { Project } from "./ui/Project/Project";
import { TimelineControl } from "./ui/Timeline/TimelineControl";
import { updateProject } from "./features/projects/projectsSlice";
import { Card, CardContent } from "@mui/material";
import { TaskInfo } from "./ui/TaskInfo/TaskInfo";

function App() {
  const wrapper = useRef(null);
  const tasks = useAppSelector((state) => state.tasks.tasks);
  const tasksState = useAppSelector((state) => state.tasks);

  const [mouseDown, setMouseDown] = useState(false);
  const [mouseX, setMouseX] = useState<number | undefined>(undefined);

  const project = useAppSelector((s) => s.projects.allProjects[0]);
  const dispatch = useAppDispatch();

  const defaultProject = useMemo(() => ({
    startDate: Date.now() - 7 * 24 * 60 * 60 * 1000, // 1 week ago
    endDate: Date.now() + 7 * 24 * 60 * 60 * 1000,   // 1 week from now
  }), []);
  const currentProject = project ?? defaultProject;

  const setTimelineStartDate = (date: number) =>
    date && project && dispatch(updateProject({ ...project, startDate: date }));
  const setTimelineEndDate = (date: number) =>
    date && project && dispatch(updateProject({ ...project, endDate: date }));

  let sortedTasks;
  if (tasks.length > 0) {
    try {
      sortedTasks = [...tasks]?.sort((a, b) => {
        const dateA =
          a.startDate && DateTime.fromISO(a.startDate).isValid
            ? DateTime.fromISO(a.startDate)
            : DateTime.now();
        const dateB =
          b.startDate && DateTime.fromISO(b.startDate).isValid
            ? DateTime.fromISO(b.startDate)
            : DateTime.now();

        const diff = dateA.diff(dateB, "second").seconds;
        return diff > 0 ? -1 : 1;
      });
    } catch (e) {
      console.log(e);
    }
  }

  const [startDate, setStartDate] = useState<Date | null>(
    new Date(currentProject.startDate || 0),
  );
  const [endDate, setEndDate] = useState<Date | null>(
    new Date(currentProject.endDate || 0),
  );

  useEffect(() => {
    currentProject.startDate !== startDate?.getTime() &&
      setStartDate(new Date(currentProject.startDate || 0));
    currentProject.endDate !== endDate?.getTime() &&
      setEndDate(new Date(currentProject.endDate || 0));
  }, [currentProject]);

  useEffect(() => {
    startDate && setTimelineStartDate(startDate.getTime());
    endDate && setTimelineEndDate(endDate.getTime());
  }, [startDate, endDate]);

  const timelineData = useTimelineData(wrapper, {
    startDate: startDate ? startDate : null,
    endDate: endDate ? endDate : null,
  });

  const calculatedData = timelineData[1];

  const calculatedTaskData = sortedTasks?.map((task) =>
    calculateTask(task, calculatedData, startDate, endDate),
  );

  const handleMouseMove: MouseEventHandler<HTMLDivElement> = (e) => {
    function round300seconds(x: number) {
      return Math.ceil(x / 300) * 300;
    }

    if (mouseDown && mouseX) {
      const diff = mouseX - e.clientX;
      const moveTime = diff / (timelineData[1]?.unitPixels || 1);
      const moveSeconds = round300seconds(moveTime);
      startDate &&
        setStartDate(
          DateTime.fromJSDate(startDate)
            .minus({ seconds: -moveSeconds })
            .toJSDate(),
        );
      endDate &&
        setEndDate(
          DateTime.fromJSDate(endDate)
            .minus({ seconds: -moveSeconds })
            .toJSDate(),
        );
      setMouseX(e.clientX);
    }
  };

  return (
    <AppColumns>
      <Header>
        <Card>
          <CardContent>
            <div style={{ overflow: "hidden", flexGrow: 1 }} ref={wrapper}>
              <TimelineControl />
            </div>
          </CardContent>
        </Card>
      </Header>
      <CenterPanel>
        <Card>
          <CardContent>
            <div
              style={{ overflow: "hidden", flexGrow: 1 }}
              ref={wrapper}
              onMouseDown={(e) => {
                setMouseX(e.clientX);
                setMouseDown(true);
              }}
              onMouseUp={() => {
                setMouseX(undefined);
                setMouseDown(false);
              }}
              onMouseMove={handleMouseMove}
            >
              <RenderTimelineControl timelineData={timelineData} />
            </div>
            <div style={{ overflow: "hidden", flexGrow: 1 }} ref={wrapper}>
              <div
                onMouseDown={(e) => {
                  setMouseX(e.clientX);
                  setMouseDown(true);
                }}
                onMouseUp={() => {
                  setMouseX(undefined);
                  setMouseDown(false);
                }}
                onMouseMove={handleMouseMove}
              >
                <StyledRenderTasks
                  tasks={calculatedTaskData || []}
                  width={timelineData[0]}
                  onClick={(task) => {
                    const selected = tasks.find((f) => f.id === task.id);
                    selected &&
                      dispatch(tasksSlice.actions.selectTask(selected));
                  }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </CenterPanel>
      {
        <RightPanel>
          <Project />
          {!tasksState.editing && <TaskInfo />}
          {tasksState.editing && <Form />}
          <ListOfTasks />
        </RightPanel>
      }
    </AppColumns>
  );
}

const Header = styled.div`
  grid-area: header;
`;

const AppColumns = styled.div`
  display: grid;
  grid-template-columns: auto 1fr 360px;
  grid-template-rows: 72px auto;
  grid-template-areas:
    "header header sidebar"
    "left center sidebar";
`;

const LeftPanel = styled.div`
  grid-area: left;
  padding: 8px;
  display: flex;
  align-self: start;

  flex-direction: column;
  gap: 8px;
  overflow: hidden;
`;
const CenterPanel = styled.div`
  grid-area: center;
  padding: 8px;
  display: flex;
  flex-grow: 1;
  flex-shrink: 1;
  align-self: start;
  flex-direction: column;
  gap: 8px;
  overflow: hidden;
`;

const RightPanel = styled.div`
  grid-area: sidebar;
  padding: 8px;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const StyledRenderTasks = styled(RenderTasks)`
  fill: tan;
  background-color: #eeeae9;

  & > .task {
    fill: #535bf2;

    & .text {
      fill: #000000;
      line-height: 12px;
      font-size: 12px;
    }

    & .duration {
      fill: #535bf2;
    }
  }
`;
export default App;
