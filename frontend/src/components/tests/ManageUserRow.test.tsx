import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ManageUserRow from "../ManageUserRow";

function renderRow(isMe: boolean, email: string) {
  render(
    <MemoryRouter> {/* Adapted from Medium tutorial: "How to test React Router components" by Danijel Maksimovic*/}
      <table>
        <tbody>
          <ManageUserRow
            id={3}
            username="Sensei_Nathan"
            email={email}
            role="teacher"
            isMe={isMe}
          />
        </tbody>
      </table>
    </MemoryRouter>
  );
}

describe("ManageUserRow", () => {
  it("shows the username, email and role", () => {
    renderRow(false, "nathan@email.com");

    expect(screen.getByText("Sensei_Nathan")).toBeInTheDocument();
    expect(screen.getByText("nathan@email.com")).toBeInTheDocument();
    expect(screen.getByText("Teacher")).toBeInTheDocument();
  });



  it("shows 'No email' when the email is empty", () => {
    renderRow(false, "");

    expect(screen.getByText("No email")).toBeInTheDocument();
  });



  it("links Edit to the right address", () => {
    renderRow(false, "nathan@email.com");

    expect(screen.getByRole("link", { name: "Edit" })).toHaveAttribute(
      "href",
      "/admin/users/3/edit"
    );
  });



  it("shows a Delete link for other users", () => {
    renderRow(false, "nathan@email.com");

    expect(screen.getByRole("link", { name: "Delete" })).toHaveAttribute(
      "href",
      "/admin/users/3/delete"
    );
  });


  
  it("hides the Delete link on your own row", () => {
    renderRow(true, "nathan@email.com");

    expect(screen.queryByRole("link", { name: "Delete" })).not.toBeInTheDocument();
  });
});