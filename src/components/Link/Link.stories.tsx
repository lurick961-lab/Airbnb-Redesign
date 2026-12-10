/* @ds-generated d64004db073bc973 — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Airbnb UI Kit · 238:2309
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, userEvent, within } from "@storybook/test";
import { Link } from "./Link";
const meta = {
  title: "Components/Link", component: Link, tags: ["autodocs"],
  parameters: { layout: "fullscreen", docs: { description: { component: "Subtle and Legal links from the [Figma Links master set](https://www.figma.com/design/uMd5nFS92xrtYjID68zMVZ/?node-id=238-2309)." } } },
  decorators: [(Story) => <main style={{ background: "white", minHeight: "100vh", padding: 24 }}><Story /><span id="link-example" /></main>],
  args: { href: "#link-example" },
} satisfies Meta<typeof Link>;
export default meta;
type Story = StoryObj<typeof meta>;

function master(node: string) {
  const url = "https://www.figma.com/design/uMd5nFS92xrtYjID68zMVZ/?node-id=" + node.replace(":", "-");
  return { docs: { description: { story: `[View this master in Figma](${url})` } } };
}
const navigate: Story["play"] = async ({ canvasElement }) => {
  const link = within(canvasElement).getByRole("link");
  await expect(link).toHaveAttribute("href", "#link-example");
  await userEvent.tab();
  await expect(link).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect(canvasElement.ownerDocument.location.hash).toBe("#link-example");
  link.blur();
};
const focus: Story["play"] = async ({ canvasElement }) => {
  await userEvent.tab();
  await expect(within(canvasElement).getByRole("link")).toHaveFocus();
};

export const ShowDefault: Story = { parameters: master("238:2310"), args: {"variant":"subtle","size":"sm","children":"Show","trailingChevron":false}, play: navigate };

export const ShowFocus: Story = { parameters: master("238:2312"), args: {"variant":"subtle","size":"sm","children":"Show","trailingChevron":false}, play: focus };

export const ShowMoreDefault: Story = { parameters: master("238:2314"), args: {"variant":"subtle","size":"md","children":"Show more","trailingChevron":true}, play: navigate };

export const ShowMoreFocus: Story = { parameters: master("238:2319"), args: {"variant":"subtle","size":"md","children":"Show more","trailingChevron":true}, play: focus };

export const CleaningFeeDefault: Story = { parameters: master("238:2325"), args: {"variant":"subtle","size":"md","children":"Cleaning fee","trailingChevron":false}, play: navigate };

export const CleaningFeeFocus: Story = { parameters: master("238:2327"), args: {"variant":"subtle","size":"md","children":"Cleaning fee","trailingChevron":false}, play: focus };

export const TermsOfServiceDefault: Story = { parameters: master("238:2329"), args: {"variant":"legal","size":"sm","children":"Terms of Service","trailingChevron":false}, play: navigate };

export const TermsOfServiceFocus: Story = { parameters: master("238:2331"), args: {"variant":"legal","size":"sm","children":"Terms of Service","trailingChevron":false}, play: focus };

