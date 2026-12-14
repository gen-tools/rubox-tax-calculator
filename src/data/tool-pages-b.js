import rates from './rates.json';

const fee = rates.marketplaceFee;
const pct = Math.round(fee * 100);
const keep = (p) => Math.floor(p * (1 - fee) + 1e-9);
const need = (k) => { let n = Math.max(0, Math.floor(k / (1 - fee)) - 2); while (keep(n) < k) n++; return n; };

export const TOOL_PAGES_B = {
  'gamepass-tax-calculator': {
    path: '/gamepass-tax-calculator',
    title: 'Game Pass Tax Calculator | Roblox Gamepass Price & Payout Tool',
    description: `Calculate how much Robux you earn from any Roblox Game Pass after the ${pct}% fee, or find the exact Gamepass price to set for your target.`,
    h1: 'Roblox Game Pass Tax Calculator',
    mode: 'after',
    start: 500,
    quickAnswer: `For a pass you own, the standard ${pct}% Marketplace Fee model leaves a ${100 - pct}% creator share. To target 500 Robux, this calculator estimates a price of ${need(500)} Robux; a listed price of 500 gives an estimated ${keep(500)} Robux before any other adjustments.`,
    sections: [
      {
        h2: 'How Roblox Game Pass tax works',
        p: [
          `Game Passes are permanent, one-time purchases that unlock VIP access, extra inventory slots, 2x multipliers, or cosmetic perks in your experience. Because a player only buys a Game Pass once, pricing it right from day one has an outsized effect on your lifetime revenue.`,
          `For a pass you own, Roblox describes a 30% Marketplace Fee and a 70% creator share. This calculator uses that standard share for its estimate; affiliate sales and other transaction types can use different splits.`
        ],
        subs: [
          {
            h3: 'Why Game Pass pricing requires backwards math',
            p: [
              `If you want each VIP pass sale to net you 500 Robux, charging 500 only leaves you ${keep(500)}. Dividing 500 by ${(1 - fee).toFixed(2)} and rounding up gives ${need(500)} Robux—the exact minimum sticker price needed to clear 500 Robux per buyer.`
            ]
          },
          {
            h3: 'Charm prices (.99) vs. clean round prices',
            p: [
              `Many Roblox shops use prices like 49, 99, 249, or 499 Robux because they feel slightly cheaper to buyers. While psychological pricing can lift conversion, remember that 99 × 0.70 = 69.3 (yielding ${keep(99)} Robux) and 499 × 0.70 = 349.3 (yielding ${keep(499)} Robux). In contrast, 100 gives ${keep(100)} and 500 gives ${keep(500)}. Use the Cleaner prices tab to weigh friendly numbers against your exact net target.`
            ]
          }
        ]
      },
      {
        h2: 'Building a balanced Game Pass price ladder',
        p: [
          `If your experience offers several passes, distinct price tiers can help players compare the benefits and costs. The examples below are planning ranges, not Roblox requirements:`
        ],
        ul: [
          `Entry / Starter Pass (49–99 Robux): Low-friction impulse buy that nets ${keep(49)}–${keep(99)} Robux and turns free players into paying supporters.`,
          `Core Utility Pass (199–399 Robux): High-value gameplay convenience like Auto-Collect or 2x XP, netting ${keep(199)}–${keep(399)} Robux per sale.`,
          `VIP / Premium Pass (499–799 Robux): Status perks, chat tags, and exclusive areas that net ${keep(499)}–${keep(799)} Robux.`,
          `High-Roller / Admin Pass (1,499–2,999 Robux): Endgame or server-wide perks aimed at your most dedicated fans, netting ${keep(1499).toLocaleString('en-US')}–${keep(2999).toLocaleString('en-US')} Robux.`
        ]
      },
      {
        h2: 'Planning Game Pass discounts without hurting revenue',
        p: [
          `Holiday events and major updates are great times to discount Game Passes, but you should always check the break-even sales multiple before cutting prices. A 20% discount on a 1,000 Robux pass reduces the sticker price to 800 Robux and your payout from ${keep(1000)} to ${keep(800)} Robux. That means you need 1.25× as many buyers just to earn the same Robux you would have made at full price.`,
          `Open the Sale planner tab above, enter your normal Game Pass price and discount percentage, and see both your discounted payout and the exact sales multiplier needed to break even.`
        ]
      },
      {
        h2: 'Pending Robux and group-owned passes',
        p: [
          `Roblox says pass proceeds can appear as pending before they are available; the hold period varies by transaction, so check your transaction history for the current status. Group payouts distribute existing group funds and are separate from the purchase fee. Roblox counts group payouts toward DevEx when the underlying funds are bona fide earnings.`
        ]
      },
      {
        h2: 'Regional pricing and the amount to enter',
        p: [
          `Roblox Managed Pricing can show different prices for a pass based on a player's economic location. This calculator does not determine a player's regional price: enter the actual price shown for that transaction to estimate the creator share. Roblox's regional pricing documentation says adjusted prices do not exceed the default price and may be up to 70% lower.`,
          `If you show prices in a custom in-game interface, Roblox recommends retrieving current product information so the displayed price matches the purchase prompt. See the official <a href="https://create.roblox.com/docs/production/monetization/regional-pricing" rel="noopener" target="_blank">Regional Pricing documentation</a>.`
        ]
      },
      {
        h2: 'Quick checklist before publishing your Game Pass',
        ol: [
          `Decide how much net Robux you want to keep per pass sale.`,
          `Use this Game Pass Tax Calculator to find the minimum price to set.`,
          `Compare the nearest round prices in the Cleaner prices tab.`,
          `Confirm that your pass tiers have clear, non-overlapping value for players.`,
          `Test a purchase in Studio or live experience to verify the perk unlocks reliably.`
        ]
      }
    ],
    tableTitle: 'Common Game Pass prices & creator payouts',
    tableMode: 'keep',
    tableRows: [49, 99, 149, 249, 299, 499, 999, 1999],
    faq: [
      ['What fee does this calculator use for a Game Pass?', `For a pass you own, this calculator uses the standard ${pct}% Marketplace Fee model, leaving a ${100 - pct}% creator share. Affiliate and other sale types can use different splits.`],
      ['What price should I set on a Game Pass to target 500 Robux?', `Under this calculator's model, a price of ${need(500)} Robux estimates to 500 Robux after the standard 30% share. The rounding is an estimate; check your transaction record for the credited amount.`],
      ['Should I price a Game Pass at 99 or 100 Robux?', `Under this calculator's model, 99 Robux estimates to ${keep(99)} and 100 Robux to ${keep(100)} after the 30% share. Fractional rounding is an assumption; compare with your transaction records.`],
      ['How long do Game Pass proceeds stay pending?', 'Roblox says pass-sale Robux can be pending before they become available. The hold period varies by transaction; check My Transactions for the current status.'],
      ['Does the calculator account for regional prices?', 'No. Managed Pricing can show a different price by a player’s economic location. Enter the price shown for that transaction; see Roblox’s Regional Pricing documentation for details.'],
      ['Can I change the fee % for special scenarios?', 'Yes. Open the Settings tab in the calculator to test any custom fee percentage from 0% to 99%.']
    ]
  },

  'developer-product-calculator': {
    path: '/developer-product-calculator',
    title: 'Developer Product Calculator | Roblox Dev Product Tax & Payouts',
    description: `Calculate net Robux payouts for Roblox Developer Products after the ${pct}% fee. Estimate single purchases, bulk bundles, and consumable pricing.`,
    h1: 'Roblox Developer Product Calculator',
    mode: 'before',
    start: 100,
    quickAnswer: `Developer Products are repeatable in-game purchases. For a Developer Product you own, this calculator uses Roblox's standard ${pct}% Marketplace Fee model; a listed price of 100 Robux estimates to ${keep(100)} Robux for the creator.`,
    sections: [
      {
        h2: 'How Developer Product payouts work',
        p: [
          `Unlike Game Passes, which a player can only buy once, Developer Products can be purchased an unlimited number of times inside your experience. Common examples include in-game currency packs, stage skips, server-wide luck boosts, extra lives, and loot crates.`,
          `For Developer Products you own, Roblox's standard model returns 70% of Robux spent to the creator after the 30% Marketplace Fee. This calculator estimates that share for a listed price; other transaction types can use different splits.`
        ],
        subs: [
          {
            h3: 'Why per-purchase rounding matters for Dev Products',
            p: [
              `This calculator rounds its 70% estimate down for each listed price. For a 99 Robux product, it estimates ${keep(99)} Robux per purchase. If you multiply 100 such modeled purchases, the estimate is ${keep(99) * 100}; applying 70% once to the combined 9,900 Robux gives ${Math.floor(9900 * (1 - fee))}. Treat this per-purchase rounding as a calculator assumption and compare with Roblox transaction records.`
            ]
          },
          {
            h3: 'Comparing low-cost product prices',
            p: [
              `At lower prices, even small differences between listed prices can change the estimated amount. Under this calculator's model, 12 Robux gives 8.4 before rounding and 8 after rounding down, while 10 Robux gives 7. Check actual transaction records before treating the rounding difference as Roblox policy.`
            ]
          }
        ]
      },
      {
        h2: 'Organizing Developer Product price tiers',
        p: [
          `If your experience offers several repeat-purchase products, grouping them by the amount or gameplay effect can make comparisons clearer. These are examples rather than recommended universal price points:`
        ],
        ul: [
          `Micro-consumables (10–30 Robux): Instant revives, stage skips, or small boosts that keep players in the gameplay loop and net ${keep(10)}–${keep(30)} Robux.`,
          `Starter currency packs (50–100 Robux): Accessible entry bundles netting ${keep(50)}–${keep(100)} Robux per purchase.`,
          `Mid-priced products (250–500 Robux): compare the listed price with the amount of in-game currency or other benefit provided; the calculator estimates ${keep(250)}–${keep(500)} Robux for these prices.`,
          `Higher-priced products (1,000–5,000 Robux): show the benefit clearly and check whether its value fits your experience; the calculator estimates ${keep(1000).toLocaleString('en-US')}–${keep(5000).toLocaleString('en-US')} Robux for these prices.`
        ]
      },
      {
        h2: 'Using the Bulk list and Sale planner for Dev Products',
        p: [
          `If you manage a shop with multiple currency packs and boosts, switch to the Bulk list tab above and paste one Dev Product price per line. The calculator totals your net Robux across all items while applying per-purchase rounding to each tier.`,
          `Running a limited-time 2x event or weekend discount? Enter your regular Dev Product price and discount percentage in the Sale planner tab to see exactly how many extra purchases you need to earn the same Robux.`
        ]
      },
      {
        h2: 'Developer Products and DevEx eligibility',
        p: [
          `Earned Robux from legitimate Developer Product purchases count toward Roblox's Developer Exchange (DevEx) requirements once they clear pending status. Using the DevEx estimate line directly beneath the result box—or chaining your net total into our Robux to USD calculator—lets you forecast real-world studio revenue from your daily Dev Product volume.`,
          `Eligible Developer Product earnings can count toward DevEx. The program requires at least 30,000 Earned Robux, but Roblox reviews each request and determines which Robux qualify. Check the official <a href="https://create.roblox.com/docs/production/monetization/developer-exchange" rel="noopener" target="_blank">DevEx requirements</a> before planning a cash-out.`
        ]
      },
      {
        h2: 'Best practices for Developer Product pricing',
        ol: [
          `If the listed price is a multiple of 10, multiplying it by 0.70 produces a whole number mathematically. This may make estimates easier to compare, but does not establish Roblox's transaction rounding rule.`,
          `Audit your entire consumable catalog in the Bulk list tab before launching an update.`,
          `Keep your ProcessReceipt callback reliable on the server so every taxed purchase grants its reward cleanly.`,
          `Track net Earned Robux rather than gross sales when calculating ad ROI and DevEx targets.`
        ]
      }
    ],
    tableTitle: 'Developer Product price tiers & payouts',
    tableMode: 'keep',
    tableRows: [10, 25, 50, 99, 100, 250, 500, 1000, 2500, 5000],
    faq: [
      ['What fee does this calculator use for Developer Products?', `For a Developer Product you own, this calculator uses the standard ${pct}% Marketplace Fee model, leaving an estimated ${100 - pct}% creator share. Other transaction types can use different splits.`],
      ['What is the difference between a Game Pass and a Developer Product?', 'A pass grants a one-time purchase benefit, while a Developer Product can be purchased more than once. The standard creator-share model for this calculator is 70% for your own pass or Developer Product sales.'],
      [`Does the calculator's rounding match Roblox exactly?`, 'The calculator models a fractional 70% share by rounding down to a whole Robux. This is an estimate; use your Roblox transaction records to confirm the amount credited.'],
      ['How do I estimate totals from multiple Dev Products?', 'Open the Bulk list and enter each listed price on a new line. It totals the calculator’s estimated creator share for those prices.'],
      ['Can Developer Product earnings count toward DevEx?', 'Eligible earnings can count as Earned Robux. Roblox reviews each DevEx request and determines whether the Robux qualify; see its current requirements.'],
      ['Can Developer Product proceeds be pending?', 'Roblox can show earned sale proceeds as pending before they become available. Check My Transactions for the status; the hold period varies by transaction.']
    ]
  }
};

