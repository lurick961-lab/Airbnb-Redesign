import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Chips, type ChipsProps } from "./Chips";
import styles from "./Chips.css?raw";

const meta = {
  title: "Components/Chips", component: Chips, tags: ["autodocs"],
  args: { children: "1", onClick: fn() },
  parameters: { layout: "centered", design: { type: "figma", url: "https://www.figma.com/design/uMd5nFS92xrtYjID68zMVZ/?node-id=374-389" } },
} satisfies Meta<typeof Chips>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { play: async ({ canvasElement, args }) => {
  await userEvent.click(within(canvasElement).getByRole("button"));
  await expect(args.onClick).toHaveBeenCalled();
} };
const preview = (state: "hover" | "active"): Story["render"] => args => (
  <><style>{styles.replaceAll(":" + state, "[data-chip-preview]")}</style><Chips {...args} data-chip-preview="" /></>
);
export const Hover: Story = { render: preview("hover") };
export const Pressed: Story = { render: preview("active") };
export const Selected: Story = { args: { selected: true } };
export const Focus: Story = { play: async ({ canvasElement }) => {
  await userEvent.tab();
  await expect(within(canvasElement).getByRole("button")).toHaveFocus();
} };

function CategoryRow(args: ChipsProps) {
  const [chosen, setChosen] = useState("Hotels");
  return <div role="group" aria-label="Stay category" style={{ display: "flex", gap: "calc(var(--spacing) * 5)" }}>
    {["Hotels", "Motel", "Guesthouse", "Resort"].map(label => <Chips {...args} key={label} selected={chosen === label}
      onClick={event => { setChosen(label); args.onClick?.(event); }}>{label}</Chips>)}
  </div>;
}
export const HomeCategories: Story = { render: args => <CategoryRow {...args} />, play: async ({ canvasElement }) => {
  const group = within(canvasElement);
  const [hotel, motel] = group.getAllByRole("button");
  if (!hotel || !motel) throw new Error("Expected the Hotels and Motel category controls.");
  await expect(hotel).toHaveAccessibleName("Hotels");
  await expect(motel).toHaveAccessibleName("Motel");
  await expect(hotel).toHaveAttribute("aria-pressed", "true");
  await userEvent.click(motel);
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");
  await expect(group.getByRole("button", { pressed: true })).toHaveTextContent("Guesthouse");
  await userEvent.click(hotel);
} };
