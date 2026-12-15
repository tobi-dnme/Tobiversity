import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AreYouSure from "../AreYouSure";

describe("AreYouSure", () => {
  it("shows the message that is passed", () => {
    render(
      <AreYouSure
        message="Are you sure you want to delete this course?"
        saving={false}
        onYes={() => {}}
        onNo={() => {}}
      />
    );

    expect(
      screen.getByText("Are you sure you want to delete this course?")
    ).toBeInTheDocument();
  });



    it("calls onYes when Yes is clicked", async () => {
    const user = userEvent.setup();
    const handleYes = vi.fn();

    render(
      <AreYouSure
        message="Are you sure?"
        saving={false}
        onYes={handleYes}
        onNo={() => {}}
      />
    );

    await user.click(screen.getByRole("button", { name: "Yes" }));

    expect(handleYes).toHaveBeenCalledTimes(1);
  });


  
  it("calls onNo when No is clicked", async () => {
    const user = userEvent.setup();
    const handleNo = vi.fn();

    render(
      <AreYouSure
        message="Are you sure?"
        saving={false}
        onYes={() => {}}
        onNo={handleNo}
      />
    );

    await user.click(screen.getByRole("button", { name: "No" }));

    expect(handleNo).toHaveBeenCalledTimes(1);
  });
});