/* @ds-generated 07febd9b585c44bd — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Card (238:2378)
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Card } from "./Card";
import type { CardProps } from "./Card";

function CardDemo(args: CardProps) {
  const [saved, setSaved] = useState(false);
  const [closed, setClosed] = useState(false);
  const [reserved, setReserved] = useState(false);
  return <div>
    {closed ? <div><p role="status">Map card closed</p><button type="button" data-testid="restore-map-card" onClick={() => { setClosed(false); setSaved(false); }}>Show map card</button></div> : <Card {...args} saved={saved}
      onFavoriteChange={(value) => { setSaved(value); args.onFavoriteChange?.(value); }}
      onClose={() => { setClosed(true); args.onClose?.(); }}
      onReserve={() => { setReserved(true); args.onReserve?.(); }} />}
    {saved && <p role="status">Saved to favorites</p>}
    {reserved && <p role="status">Demo reservation requested</p>}
    <span id="card-details" />
  </div>;
}

const meta = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
  args: { onFavoriteChange: fn(), onClose: fn(), onReserve: fn(), detailHref: "#card-details" },
  parameters: { layout: "fullscreen", design: { type: "figma", url: "https://www.figma.com/design/uMd5nFS92xrtYjID68zMVZ/?node-id=238-2378" } },
  decorators: [(Story) => <main style={{ background: "#E5E5E5", minHeight: "100vh", padding: 24 }}><Story /></main>],
  render: (args) => <CardDemo {...args} />,
} satisfies Meta<typeof Card>;
export default meta;
type Story = StoryObj<typeof meta>;

const save: Story["play"] = async ({ canvasElement, args }) => {
  const canvas = within(canvasElement);
  const button = canvas.getByRole("button", { name: "Save listing" });
  await userEvent.tab();
  await expect(button).toHaveFocus();
  await userEvent.click(button);
  await expect(args.onFavoriteChange).toHaveBeenCalledWith(true);
  await expect(button).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(button);
  await expect(button).toHaveAttribute("aria-pressed", "false");
  button.blur();
};
export const Default: Story = { args: { cardType: "Default Card" }, play: save };
export const Discount: Story = { args: { cardType: "Discount Card" }, play: save };
export const Map: Story = {
  args: { cardType: "Map Card" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Save listing" }));
    await expect(args.onFavoriteChange).toHaveBeenCalledWith(true);
    await userEvent.click(canvas.getByRole("button", { name: "Close card" }));
    await expect(args.onClose).toHaveBeenCalled();
    await expect(canvas.queryByTestId("ds-card")).not.toBeInTheDocument();
    await userEvent.click(canvas.getByTestId("restore-map-card"));
  },
};
export const Sleep: Story = {
  args: { cardType: "Sleep Card" },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText("2 single beds")).toBeVisible();
  },
};
export const Reservation: Story = {
  args: { cardType: "Reservation Card" },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Reserve" }));
    await expect(args.onReserve).toHaveBeenCalled();
    await expect(canvas.getByRole("status")).toHaveTextContent("Demo reservation requested");
    await expect(canvas.getByText("2/6/2023")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Cleaning fee" })).toHaveAttribute("href", "#card-details");
    canvas.getByRole("button").blur();
  },
};
export const ReservationConfirmation: Story = {
  args: { cardType: "Reservation Confirmation Card" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Price details")).toBeVisible();
    await expect(canvas.getByRole("link", { name: "Cleaning fee" })).toHaveAttribute("href", "#card-details");
  },
};
