import { useEffect, useState } from "react";
import { TaskData } from "@shyclown/sg-gantt/types/timelineData.types";

export const useData = () => {
  const [tasks, setTasks] = useState<{ [key: string]: any }[]>([]);

  const storeLocalTask = (data: TaskData) => {
    const local = localStorage.getItem("storage");
    const parsed = (local && JSON.parse(local)) || [];
    localStorage.setItem("storage", JSON.stringify([...parsed, data]));
  };
  const getLocalTasks = () => localStorage.getItem("storage");

  useEffect(() => {
    const data = getLocalTasks();
    const parsed = data && JSON.parse(data);
    parsed && setTasks(parsed);
  }, []);

  return { tasks, getLocalTasks, storeLocalTask };
};
