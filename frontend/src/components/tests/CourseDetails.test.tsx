import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { Course } from "../../types";
import CourseDetails from "../CourseDetails";

const courses: Course[] = [
  {
    id: 1,
    title: "Intro to Shadowboxing",
    description: "Learn the basics.",
    date_added: "2026-10-19",
    teacher: 3,
  },
  {
    id: 2,
    title: "Drunk History",
    description: "Remembering the past... as much as we can.",
    date_added: "2026-09-22",
    teacher: null,
  },
];

describe("CourseDetails", () => {
  it("shows a message when there are no courses", () => {
    render(<CourseDetails courses={[]} enrolledIds={[]} onEnrolClick={() => {}} />);

    expect(screen.getByText("No courses yet.")).toBeInTheDocument();
  });



    it("shows the title of every course", () => {
    render(<CourseDetails courses={courses} enrolledIds={[]} onEnrolClick={() => {}} />);

    expect(screen.getByText("Intro to Shadowboxing")).toBeInTheDocument();
    expect(screen.getByText("Drunk History")).toBeInTheDocument();
  });



  it("shows Leave for enrolled courses and Enrol for the others", () => {
    render(<CourseDetails courses={courses} enrolledIds={[1]} onEnrolClick={() => {}} />);

    expect(screen.getByRole("button", { name: "Leave" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Enrol" })).toBeInTheDocument();
  });


  
  it("calls onEnrolClick with the course id when Enrol is clicked", async () => {
    const user = userEvent.setup();
    const handleEnrolClick = vi.fn();

    render(
      <CourseDetails courses={courses} enrolledIds={[1]} onEnrolClick={handleEnrolClick} />
    );

    await user.click(screen.getByRole("button", { name: "Enrol" }));

    expect(handleEnrolClick).toHaveBeenCalledWith(2);
  });
});


