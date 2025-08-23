export const DESKTOP_NAVIGATION_ITEMS = [
  {
    label: "Trade",
    href: "/trade",
    hasDropdown: true,
    dropdownItems: [
      { label: "Spot Trading", href: "/trade/spot" },
      { label: "Futures Trading", href: "/trade/futures" },
      { label: "Options Trading", href: "/trade/options" },
    ],
  },
  {
    label: "Token Factory",
    href: "/token-factory",
    isActive: true,
  },
  {
    label: "Launchpad",
    href: "/launchpad",
  },
  {
    label: "Referral Program",
    href: "/referrals",
  },
  {
    label: "Whitepaper",
    href: "/whitepaper",
  },
];

export const MOBILE_NAVIGATION_ITEMS = [
  {
    label: "Trade",
    hasDropdown: true,
    subItems: [
      { label: "Perp", href: "/trade/perp", hasBorder: true },
      { label: "Swap", href: "/trade/swap" },
    ],
  },
  {
    label: "Token Factory",
    href: "/token-factory",
  },
  {
    label: "Launchpad",
    href: "/launchpad",
  },
  {
    label: "Referral Program",
    href: "/referrals",
    isMultiLine: true,
  },
  {
    label: "Dashboard",
    hasDropdown: true,
    subItems: [
      { label: "My Tokens", href: "/dashboard/tokens", hasBorder: true },
      { label: "Liquidity Manager", href: "/dashboard/liquidity" },
      { label: "Token Manager", href: "/dashboard/token-manager" },
      { label: "Launchpad Manager", href: "/dashboard/launchpad-manager" },
    ],
  },
];