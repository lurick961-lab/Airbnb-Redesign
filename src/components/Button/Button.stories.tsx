/* @ds-generated 58eaa1e84dc88558 — `pnpm ds:gen` 이 만든 파일입니다.
   Figma: Airbnb UI Kit · 238:2153, 238:2188, 238:2256
   직접 고치면 다음 생성 때 충돌로 보고되고 덮어쓰지 않습니다. */
import type { Meta, StoryObj } from "@storybook/react";
import { expect, fn, userEvent, within } from "@storybook/test";
import { Button } from "./Button";
import css from "./Button.css?raw";

const meta = {
  title: "Components/Button", component: Button, tags: ["autodocs"],
  args: { children: "Button", onClick: fn() },
  decorators: [(Story) => <main style={{ minHeight: "100vh", padding: 24, background: "white" }}><div style={{ maxWidth: 520 }}><Story /></div></main>],
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Button>;
export default meta;
type Story = StoryObj<typeof meta>;

function master(node: string) {
  const url = "https://www.figma.com/design/uMd5nFS92xrtYjID68zMVZ/?node-id=" + node.replace(":", "-");
  return { docs: { description: { story: `[View this master in Figma](${url})` } } };
}

// Reuse the real interaction rules when displaying several states side by side.
const interactionRules = (css.match(/[^{}]+\{[^{}]*\}/g) ?? [])
  .filter(rule => /:hover|:active|:focus-visible/.test(rule))
  .join("\n");
const previewCss = interactionRules.replaceAll(":hover", '[data-preview~="hover"]')
  .replaceAll(":active", '[data-preview~="active"]')
  .replaceAll(":focus-visible", '[data-preview~="focus"]');

function preview(pointer: "hover" | "active"): Story["render"] {
  return (args) => <><style>{previewCss}</style><Button {...args} data-preview={pointer === "active" ? "hover active" : "hover"} /></>;
}

const columns = ["Default", "Hover", "Pressed", "Focus", "Loading", "Disabled"] as const;
export const MasterComponents: Story = {
  render: (args) => <div style={{ width: "calc(100vw - 48px)", overflowX: "auto" }}>
    <style>{previewCss}</style>
    {(["primary", "secondary", "tertiary"] as const).map(variant => (
      <table key={variant} style={{ borderSpacing: 24 }}>
        <caption style={{ textAlign: "left", textTransform: "capitalize" }}>{variant} Buttons</caption>
        <thead><tr><td />{columns.map(state => <th scope="col" key={state}>{state}</th>)}</tr></thead>
        <tbody>{(variant === "primary" ? ["Full-width", "Small"] : ["Full-width", "Full-width with icon", "Small"]).map(row => (
          <tr key={row}><th scope="row">{row}</th>{columns.map(state => (
            <td key={state}>
              <div style={{ width: 520 }}>
                <Button {...args} variant={variant} fullWidth={row !== "Small"} size={row === "Small" ? "s" : "m"}
                  hasIcon={row === "Full-width with icon" && !(variant === "tertiary" && state === "Disabled")}
                  disabled={state === "Disabled"} loading={state === "Loading"}
                  data-preview={state === "Pressed" ? "hover active" : state.toLowerCase()} />
              </div>
            </td>
          ))}</tr>
        ))}</tbody>
      </table>
    ))}
  </div>,
};

const click: Story["play"] = async ({ args, canvasElement }) => {
  const button = within(canvasElement).getByRole("button", { name: "Button" });
  await userEvent.click(button);
  await expect(args.onClick).toHaveBeenCalled();
  button.blur();
};
const blocked: Story["play"] = async ({ args, canvasElement }) => {
  const button = within(canvasElement).getByRole("button", { name: "Button" });
  await expect(button).toBeDisabled();
  await userEvent.click(button);
  await expect(args.onClick).not.toHaveBeenCalled();
};
const focus: Story["play"] = async ({ canvasElement }) => {
  await userEvent.tab();
  await expect(within(canvasElement).getByRole("button")).toHaveFocus();
};

export const PrimaryFullHover: Story = { parameters: master("238:2154"), args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("hover") };

export const PrimarySmallHover: Story = { parameters: master("238:2156"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("hover") };

export const PrimarySmallDisabled: Story = { parameters: master("238:2158"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false,"disabled":true}, play: blocked };

export const PrimaryFullPressed: Story = { parameters: master("238:2160"), args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("active") };

export const PrimarySmallPressed: Story = { parameters: master("238:2162"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("active") };

export const PrimaryFullDefault: Story = { parameters: master("238:2164"), name: "Default", args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false}, play: click };

export const PrimarySmallDefault: Story = { parameters: master("238:2166"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false}, play: click };

export const PrimaryFullLoading: Story = { parameters: master("238:2168"), args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false,"loading":true}, play: blocked };

export const PrimarySmallLoading: Story = { parameters: master("238:2174"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false,"loading":true}, play: blocked };

export const PrimaryFullFocus: Story = { parameters: master("238:2180"), args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false}, play: focus };

export const PrimarySmallFocus: Story = { parameters: master("238:2183"), args: {"variant":"primary","fullWidth":false,"size":"s","hasIcon":false}, play: focus };

export const PrimaryFullDisabled: Story = { parameters: master("238:2186"), args: {"variant":"primary","fullWidth":true,"size":"m","hasIcon":false,"disabled":true}, play: blocked };

export const SecondaryFullDefault: Story = { parameters: master("238:2189"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false}, play: click };

export const SecondaryFullHover: Story = { parameters: master("238:2191"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("hover") };

export const SecondaryFullPressed: Story = { parameters: master("238:2193"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("active") };

export const SecondaryFullDisabled: Story = { parameters: master("238:2195"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false,"disabled":true}, play: blocked };

export const SecondaryFullLoading: Story = { parameters: master("238:2197"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false,"loading":true}, play: blocked };

export const SecondaryFullIconDefault: Story = { parameters: master("238:2203"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true}, play: click };

export const SecondaryFullIconHover: Story = { parameters: master("238:2209"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true}, render: preview("hover") };

export const SecondaryFullIconPressed: Story = { parameters: master("238:2215"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true}, render: preview("active") };

export const SecondaryFullIconDisabled: Story = { parameters: master("238:2221"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true,"disabled":true}, play: blocked };

export const SecondarySmallDefault: Story = { parameters: master("238:2223"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false}, play: click };

export const SecondarySmallHover: Story = { parameters: master("238:2225"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("hover") };

export const SecondarySmallPressed: Story = { parameters: master("238:2227"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("active") };

export const SecondarySmallDisabled: Story = { parameters: master("238:2229"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false,"disabled":true}, play: blocked };

export const SecondarySmallLoading: Story = { parameters: master("238:2231"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false,"loading":true}, play: blocked };

export const SecondaryFullFocus: Story = { parameters: master("238:2237"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":false}, play: focus };

export const SecondaryFullIconFocus: Story = { parameters: master("238:2240"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true}, play: focus };

export const SecondaryFullIconLoading: Story = { parameters: master("238:2247"), args: {"variant":"secondary","fullWidth":true,"size":"m","hasIcon":true,"loading":true}, play: blocked };

export const SecondarySmallFocus: Story = { parameters: master("238:2253"), args: {"variant":"secondary","fullWidth":false,"size":"s","hasIcon":false}, play: focus };

export const TertiaryFullDisabled: Story = { parameters: master("238:2257"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false,"disabled":true}, play: blocked };

export const TertiaryFullLoading: Story = { parameters: master("238:2259"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false,"loading":true}, play: blocked };

export const TertiarySmallLoading: Story = { parameters: master("238:2265"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false,"loading":true}, play: blocked };

export const TertiaryFullDefault: Story = { parameters: master("238:2271"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false}, play: click };

export const TertiarySmallDefault: Story = { parameters: master("238:2273"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false}, play: click };

export const TertiaryFullHover: Story = { parameters: master("238:2275"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("hover") };

export const TertiarySmallHover: Story = { parameters: master("238:2277"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("hover") };

export const TertiaryFullPressed: Story = { parameters: master("238:2279"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false}, render: preview("active") };

export const TertiarySmallPressed: Story = { parameters: master("238:2281"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false}, render: preview("active") };

export const TertiarySmallFocus: Story = { parameters: master("238:2283"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false}, play: focus };

export const TertiaryFullIconDefault: Story = { parameters: master("238:2285"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":true}, play: click };

export const TertiaryFullIconHover: Story = { parameters: master("238:2288"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":true}, render: preview("hover") };

export const TertiaryFullIconPressed: Story = { parameters: master("238:2291"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":true}, render: preview("active") };

export const TertiaryFullFocus: Story = { parameters: master("238:2294"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false}, play: focus };

export const TertiaryFullIconFocus: Story = { parameters: master("238:2296"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":true}, play: focus };

export const TertiaryFullIconLoading: Story = { parameters: master("238:2299"), args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":true,"loading":true}, play: blocked };

export const TertiaryFullIconDisabled: Story = { parameters: master("246:6117"), name: "Tertiary Full Disabled (icon row)", args: {"variant":"tertiary","fullWidth":true,"size":"m","hasIcon":false,"disabled":true}, play: blocked };

export const TertiarySmallDisabled: Story = { parameters: master("238:2307"), args: {"variant":"tertiary","fullWidth":false,"size":"s","hasIcon":false,"disabled":true}, play: blocked };

