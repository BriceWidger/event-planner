import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { Simulate } from "react-dom/test-utils";
import DetailsPage from "./DetailsPage";

jest.mock("react-router-dom", () => ({
  useLocation: () => ({ state: { ticketQuantity: 1, ticketAmount: 150 } }),
  useNavigate: () => jest.fn(),
}));
jest.mock("../checkOutHeader/CheckoutHeader", () => () => null);
jest.mock("./DetailsOrderSummary", () => () => null);
jest.mock("./DetailsOrderSummaryDropdown", () => () => null);
jest.mock("../homepage/footer/FooterTwo", () => () => null);

test("keeps attendee details in sync between desktop and mobile forms", async () => {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  await act(async () => {
    root.render(<DetailsPage />);
  });

  for (const [name, value] of [
    ["firstName", "Sample"],
    ["lastName", "Attendee"],
    ["email", "sample@example.com"],
  ]) {
    const inputs = container.querySelectorAll(`input[name="${name}"]`);
    expect(inputs).toHaveLength(2);
    expect(inputs[0].id).not.toBe(inputs[1].id);
    for (const input of inputs) {
      expect([...container.querySelectorAll("label")].some((label) => label.htmlFor === input.id)).toBe(true);
    }
    await act(async () => Simulate.change(inputs[0], { target: { value } }));
    expect(inputs[1].value).toBe(value);
    await act(async () => Simulate.change(inputs[1], { target: { value: `${value}2` } }));
    expect(inputs[0].value).toBe(`${value}2`);
  }

  await act(async () => root.unmount());
  container.remove();
});
