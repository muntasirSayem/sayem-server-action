"use server";

import { revalidatePath } from "next/cache";
import { postTask } from "./tasks";
import { redirect } from "next/navigation";

export const createATask = async (formData) => {
  "use server";
  const newTask = Object.fromEntries(formData);
  console.log("Added:", newTask);

  const res = await postTask(newTask);
  console.log(res);
  if (res.ok) {
    revalidatePath("/tasks");
  }
  return res;
};

export const newTaskAction = async (formData) => {
  const newTask = Object.fromEntries(formData);
  console.log("Added:", newTask);

  const res = await postTask(newTask);
  console.log(res);
  if (res.ok) {
    revalidatePath("/tasks");
    redirect("/tasks");
  }
  return res;
};
