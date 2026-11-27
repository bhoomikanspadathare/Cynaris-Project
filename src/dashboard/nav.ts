export type PageId =
  | "overview"
  | "brand"
  | "foundations"
  | "colors"
  | "typography"
  | "spacing"
  | "components"
  | "buttons"
  | "inputs"
  | "forms-nav"
  | "layout-data"
  | "overlays"
  | "themes"
  | "accessibility"
  | "responsiveness"
  | "guidelines"
  | "documentation";

export interface NavItem {
  id: PageId;
  label: string;
  group: string;
  description?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Overview", group: "Get Started", description: "What CYNARIS is and how to use it" },
  { id: "brand", label: "Brand", group: "Get Started", description: "Logo, palette, and visual principles" },

  { id: "foundations", label: "Foundations", group: "Foundations", description: "Design tokens overview" },
  { id: "colors", label: "Colors", group: "Foundations", description: "Semantic color roles" },
  { id: "typography", label: "Typography", group: "Foundations", description: "Type scale and roles" },
  { id: "spacing", label: "Spacing", group: "Foundations", description: "Spacing scale and roles" },

  { id: "components", label: "All Components", group: "Components", description: "Buttons, inputs, and more" },
  { id: "buttons", label: "Buttons", group: "Components", description: "7 variants, 3 sizes" },
  { id: "inputs", label: "Inputs", group: "Components", description: "Text, password, search, number, textarea" },
  { id: "forms-nav", label: "Forms & Nav", group: "Components", description: "Checkboxes, radios, sidebar, tabs" },
  { id: "layout-data", label: "Layout & Data", group: "Components", description: "Cards, tables, stats, lists" },
  { id: "overlays", label: "Overlays", group: "Components", description: "Modals, drawers, toasts, tooltips" },

  { id: "themes", label: "Themes", group: "Themes", description: "Light and dark theme reference" },

  { id: "accessibility", label: "Accessibility", group: "Quality", description: "WCAG 2.2 AA audit and patterns" },
  { id: "responsiveness", label: "Responsiveness", group: "Quality", description: "Viewport behavior and breakpoints" },

  { id: "guidelines", label: "Guidelines", group: "Docs", description: "Accessibility, motion, iconography" },
  { id: "documentation", label: "Documentation", group: "Docs", description: "Installation and contribution" },
];

export const NAV_GROUPS: { name: string; items: NavItem[] }[] = (() => {
  const order = ["Get Started", "Foundations", "Components", "Themes", "Quality", "Docs"];
  const map = new Map<string, NavItem[]>();
  for (const item of NAV_ITEMS) {
    if (!map.has(item.group)) map.set(item.group, []);
    map.get(item.group)!.push(item);
  }
  return order.map((name) => ({ name, items: map.get(name) ?? [] }));
})();