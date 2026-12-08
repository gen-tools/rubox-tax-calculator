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
    quickAnswer: `Roblox deducts a ${pct}% marketplace fee on every Game Pass sale, leaving you ${100 - pct}%. To keep 500 Robux from a Game Pass, price it at ${need(500)} Robux; if you set the Game Pass price to 500 Robux, you keep ${keep(500)} Robux.`,
    sections: [
      {
        h2: 'How Roblox Game Pass tax works',
        p: [
          `Game Passes are permanent, one-time purchases that unlock VIP access, extra inventory slots, 2x multipliers, or cosmetic perks in your experience. Because a player only buys a Game Pass once, pricing it right from day one has an outsized effect on your lifetime revenue.`,
          `Every time a player buys your Game Pass, Roblox takes ${pct}% as a marketplace fee and credits ${100 - pct}% to your creator or group balance. Whether you sell your pass on the experience store page or prompt it inside your game UI, the ${pct}% deduction is identical.`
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
          `Successful Roblox experiences rarely rely on a single Game Pass. Instead, they offer a clear progression of 3 to 5 passes that fit different player budgets:`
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
        h2: 'Pending Robux and group-owned Game Passes',
        p: [
          `After a player purchases your Game Pass, the ${100 - pct}% payout does not become spendable immediately. Roblox holds the earned Robux in a pending state for several days as part of standard transaction verification. If your Game Pass belongs to a Roblox Group, the net Robux go into Group Funds, from which you can distribute payouts to team members without paying the 30% fee a second time.`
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
      ['How much tax does Roblox take on a Game Pass?', `Roblox takes ${pct}% of every Game Pass sale, so creators receive ${100 - pct}% of the Robux spent.`],
      ['What price should I set on a Game Pass to get 500 Robux?', `Set the Game Pass price to ${need(500)} Robux. After the 30% fee, you will keep exactly 500 Robux.`],
      ['Should I price a Game Pass at 99 or 100 Robux?', `At 99 Robux you keep ${keep(99)} Robux; at 100 Robux you keep ${keep(100)} Robux. Both pay the same 30% fee, though 99 loses a small fraction to floor rounding.`],
      ['How long does Game Pass Robux take to arrive?', 'Robux from Game Pass sales enter pending status first before moving to your available balance after Roblox’s standard holding period.'],
      ['Do group Game Passes also have a 30% tax?', 'Yes. Whether a Game Pass is owned by an individual account or a group, Roblox deducts the 30% marketplace fee at purchase.'],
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
    quickAnswer: `Developer Products are repeatable in-game purchases (coins, skips, boosts, revives) subject to Roblox's ${pct}% marketplace fee. A 100 Robux Developer Product pays you ${keep(100)} Robux per purchase.`,
    sections: [
      {
        h2: 'How Developer Product payouts work',
        p: [
          `Unlike Game Passes, which a player can only buy once, Developer Products can be purchased an unlimited number of times inside your experience. Common examples include in-game currency packs, stage skips, server-wide luck boosts, extra lives, and loot crates.`,
          `Each time a player completes a Developer Product prompt via MarketplaceService, Roblox deducts ${pct}% and credits ${100 - pct}% to the experience owner (either your personal account or your Roblox Group). Because players can buy Dev Products repeatedly during a single play session, small pricing inefficiencies compound rapidly at scale.`
        ],
        subs: [
          {
            h3: 'Why per-purchase rounding matters for Dev Products',
            p: [
              `Every Developer Product purchase is taxed and rounded down individually to a whole Robux. Suppose you price a revive product at 99 Robux. Each purchase nets ${keep(99)} Robux (since 99 × 0.70 = 69.3). Across 100 purchases, you earn ${keep(99) * 100} Robux instead of ${Math.round(9900 * (1 - fee))} Robux—a 30 Robux gap from rounding alone. Across 10,000 purchases, that gap grows to 3,000 Robux.`
            ]
          },
          {
            h3: 'Avoiding fractional waste on low-cost consumables',
            p: [
              `Low-priced Dev Products (between 5 and 50 Robux) are especially sensitive to floor rounding. For instance, pricing an item at 12 Robux gives 12 × 0.70 = 8.4 → 8 Robux (you keep 66.7%), whereas 10 Robux gives exactly 7 Robux (a clean 70%). Multiples of 10 always divide cleanly by 0.70 with zero rounding loss.`
            ]
          }
        ]
      },
      {
        h2: 'Structuring profitable Developer Product tiers',
        p: [
          `Most top-grossing Roblox experiences organize their consumable shop into clear tiers that reward larger purchases without undercutting their own margins:`
        ],
        ul: [
          `Micro-consumables (10–30 Robux): Instant revives, stage skips, or small boosts that keep players in the gameplay loop and net ${keep(10)}–${keep(30)} Robux.`,
          `Starter currency packs (50–100 Robux): Accessible entry bundles netting ${keep(50)}–${keep(100)} Robux per purchase.`,
          `Mid-tier value packs (250–500 Robux): Usually include 10%–15% bonus in-game coins to encourage upgrades while netting ${keep(250)}–${keep(500)} Robux.`,
          `Whale / Mega packs (1,000–5,000 Robux): High-impact bundles or server-wide events that net ${keep(1000).toLocaleString('en-US')}–${keep(5000).toLocaleString('en-US')} Robux per transaction.`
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
          `Because Developer Products often make up the majority of recurring revenue in simulator, tycoon, and obby experiences, tracking your 70% net yield per product tier helps you set realistic monthly payout goals. Always verify that your Roblox account meets the minimum 30,000 Earned Robux threshold and current DevEx terms before submitting a cash-out request.`
        ]
      },
      {
        h2: 'Best practices for Developer Product pricing',
        ol: [
          `Use multiples of 10 (10, 20, 50, 100, 250, 500, 1,000) whenever possible to eliminate floor-rounding waste.`,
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
      ['What is the Roblox fee on Developer Products?', `Roblox applies a ${pct}% marketplace fee to Developer Products, leaving the creator ${100 - pct}% per purchase.`],
      ['What is the difference between a Game Pass and a Developer Product?', 'A Game Pass can only be bought once per account, while a Developer Product can be purchased repeatedly inside an experience. Both currently share the 30% marketplace fee.'],
      ['Which Developer Product prices lose zero Robux to rounding?', 'Any price that is a multiple of 10 (such as 10, 20, 50, 100, 250, or 1,000) multiplies by 0.70 cleanly with zero fractional rounding loss.'],
      ['How do I calculate total earnings from multiple Dev Products?', 'Open the Bulk list tab in the calculator and enter each product price on a new line to get the per-item rounded total.'],
      ['Do Developer Product earnings count toward DevEx?', 'Yes. Earned Robux from eligible Developer Product sales qualify for DevEx once you meet Roblox’s DevEx eligibility requirements.'],
      ['Are Developer Product payouts instant?', 'Like Game Passes, Robux earned from Developer Products go through a short pending period before becoming available in your balance.']
    ]
  }
};

