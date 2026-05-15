import React from "react";

/**
 * Compact circular currency-pair badge used in place of the original coin SVGs.
 * Renders the two currency codes stacked inside a 24x24 circle so it slots
 * directly into the existing 24x24 image positions.
 */
export function CurrencyPairBadge({ from, to }) {
  return (
    <div
      className="relative flex size-[24px] shrink-0 items-center justify-center rounded-full bg-[#23262F] text-[7px] font-bold leading-[8px] text-white"
      aria-label={`${from}/${to}`}
    >
      <span className="flex flex-col items-center justify-center gap-[1px]">
        <span>{from}</span>
        <span className="text-[#777E90]">{to}</span>
      </span>
    </div>
  );
}
