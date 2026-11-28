/* Adapted from tutorial "How to Integrate Axios and React Query for Data Fetching" by Rifky Alfarez
... and mentor's notes */

import client from "./client";
import type { Course } from "../types";

export async function getCourses() {
  const response = await client.get<Course[]>("/courses/");

  if (response.status === 200) {
    return response.data;
  } else {
    throw new Error("ERROR " + response.status + ": Sorry, couldn't get you the courses");
  }
}

export async function getCourse(id: number) {
  const response = await client.get<Course>("/courses/" + id + "/");

  if (response.status === 200) {
    return response.data;
  } else {
    throw new Error("ERROR " + response.status + ": Sorry, couldn't get you that course");
  }
}

export async function getStudentCourses(userId: number) {
  const response = await client.get<Course[]>("/users/" + userId + "/courses/");

  if (response.status === 200) {
    return response.data;
  } else {
    throw new Error("ERROR " + response.status + ": Sorry Student, couldn't get your courses");
  }
}

export async function getTeacherCourses(teacherId: number) {
  const response = await client.get<Course[]>("/teachers/" + teacherId + "/courses/");

  if (response.status === 200) {
    return response.data;
  } else {
    throw new Error("ERROR " + response.status + ": Sorry Teacher, couldn't get your courses");
  }
}

export async function createCourse( title: string, description: string, teacherId: number | null ) {
  const response = await client.post<Course>("/courses/", {
    title: title,
    description: description,
    teacher: teacherId,
  });

  if (response.status === 201) {
    return response.data;
  } else {
    throw new Error(
      "Could not create the course (status " + response.status + ")"
    );
  }
}

export async function editCourse(
  courseId: number,
  title: string,
  description: string,
  teacherId: number | null
) {
  const body: { title: string; description: string; teacher?: number } = {
    title: title,
    description: description,
  };

  if (teacherId !== null) {
    body.teacher = teacherId;
  }

  const response = await client.patch<Course>("/courses/" + courseId + "/", body);

  if (response.status === 200) {
    return response.data;
  } else {
    throw new Error(
      "Could not update the course (status " + response.status + ")"
    );
  }
}

export async function deleteCourse(courseId: number) {
  const response = await client.delete("/courses/" + courseId + "/");

  if (response.status === 204) {
    return;
  } else {
    throw new Error(
      "Could not delete the course (status " + response.status + ")"
    );
  }
}