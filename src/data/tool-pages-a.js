import rates from './rates.json';

const fee = rates.marketplaceFee;
const pct = Math.round(fee * 100);
const keep = (p) => Math.floor(p * (1 - fee) + 1e-9);
const need = (k) => { let n = Math.max(0, Math.floor(k / (1 - fee)) - 2); while (keep(n) < k) n++; return n; };

export const TOOL_PAGES_A = {
  'robux-after-tax': {
    path: '/robux-after-tax',
    title: 'Robux After Tax Calculator | Find Your Exact Net Payout',
    description: `Calculate Robux after the ${pct}% Roblox marketplace fee or find the exact price to set so you keep your target Robux amount.`,
    h1: 'Robux After Tax Calculator',
    mode: 'after',
    start: 1000,
    quickAnswer: `To receive a specific amount after Roblox's ${pct}% fee, divide your target by ${(1 - fee).toFixed(2)} and round up. For example, keeping 1,000 Robux after tax requires a sale price of ${need(1000).toLocaleString('en-US')} Robux, whereas selling at 1,000 Robux leaves you ${keep(1000)} Robux.`,
    sections: [
      {
        h2: 'What "Robux after tax" actually means',
        p: [
          `Whenever a player buys a gamepass, developer product, or private server in your Roblox experience, you do not receive the full sticker price. Roblox deducts a ${pct}% marketplace fee at the moment of purchase, leaving ${100 - pct}% as your net creator payout. Players and developers commonly refer to this net figure as "Robux after tax."`,
          `Knowing your after-tax Robux is essential before you budget for game development, pay collaborators, or estimate your cash-out value through the Developer Exchange (DevEx) program. If you plan around the sticker price instead of the after-tax payout, your budget will be overstated by nearly a third on every single transaction.`
        ],
        subs: [
          {
            h3: 'Why reverse calculation matters more than forward math',
            p: [
              `Most creators start with a goal in mind: "I need 500 Robux to commission an icon" or "I want to clear 30,000 Earned Robux for my first DevEx request." Working forward from a random sticker price forces you to guess and check. This Robux After Tax Calculator opens in reverse mode by default—type the exact amount you want to keep, and it immediately computes the minimum price to set.`
            ]
          },
          {
            h3: 'Whole-number rounding and the 1-Robux trap',
            p: [
              `Roblox processes transactions in whole Robux rather than decimals. When your target divided by ${(1 - fee).toFixed(2)} produces a fraction, rounding down leaves you 1 Robux short. For instance, if you want to keep 100 Robux after tax, dividing 100 by 0.70 gives 142.857. Setting the price to 142 leaves you 99 Robux (142 × 0.70 = 99.4, floored to 99), while setting it to ${need(100)} guarantees you keep 100.`
            ]
          }
        ]
      },
      {
        h2: 'How to use the Robux After Tax Calculator',
        p: [
          `You can switch between reverse and forward calculation at any time, or use the tabs below the result box to refine your pricing strategy:`
        ],
        ol: [
          `Enter the exact Robux you want to keep in the main input box (for example, 1,000 or 5,000).`,
          `Read the large result readout to see the minimum price to set on your pass or developer product.`,
          `Check the visual split bar underneath to see the exact platform fee versus your net take-home.`,
          `Open the Cleaner prices tab if you prefer a tidy shop price ending in 0 or 5 instead of an uneven number like ${need(1000).toLocaleString('en-US')}.`,
          `Use Copy link or Copy for Discord to share the exact calculation with your development team or client.`
        ]
      },
      {
        h2: 'Choosing cleaner prices without losing your target',
        p: [
          `Mathematically exact prices such as 143, 358, or 1,429 can look unusual on an in-game store UI. Players are used to seeing round numbers like 150, 400, or 1,450. Rather than rounding down and sacrificing your margin, always round up to the nearest friendly multiple of 5, 10, or 50.`,
          `For example, if your goal is 500 Robux after tax, the exact minimum price is ${need(500)} Robux. Stepping up to 720 Robux nets you ${keep(720)} Robux, while 750 Robux nets ${keep(750)} Robux. The Cleaner prices tab calculates these next-highest multiples automatically so you can balance store aesthetics with predictable earnings.`
        ]
      },
      {
        h2: 'Planning real-world payouts and team splits',
        p: [
          `If you are paying a builder, UI designer, or scripter a fixed net amount—or saving toward the 30,000 Earned Robux DevEx threshold—after-tax math keeps everyone aligned:`
        ],
        ul: [
          `Commission payments: If a contractor asks for 2,000 Robux after tax via a gamepass, set the pass price to ${need(2000).toLocaleString('en-US')} Robux so they receive the full 2,000.`,
          `DevEx milestones: To reach 30,000 Earned Robux after the ${pct}% fee, players must spend ${need(30000).toLocaleString('en-US')} Robux across your passes and developer products.`,
          `Ad reinvestment: Subtract your sponsored ad spend from your after-tax Robux, not your gross sales, before judging whether an ad campaign was profitable.`
        ]
      },
      {
        h2: 'Common after-tax mistakes to avoid',
        p: [
          `Even experienced developers occasionally misread their payout numbers. Keep these three checks in mind before launching a new price list:`
        ],
        ul: [
          `Confusing Marketplace avatar fees with gamepass fees: The ${pct}% deduction applies to passes and developer products. Clothing, accessories, and UGC items sold on the Avatar Marketplace follow different creator revenue splits.`,
          `Forgetting pending Robux timing: After-tax Robux from sales do not appear in your spendable balance immediately—they sit in pending status for a short holding period before clearing.`,
          `Estimating DevEx from gross sales: Always run your numbers through Robux after tax first, then convert the net Earned Robux into USD or local currency.`
        ]
      }
    ],
    tableTitle: 'Target Robux after tax vs. price to set',
    tableMode: 'need',
    tableRows: [50, 100, 250, 500, 1000, 2500, 5000, 10000],
    faq: [
      ['How much is 1,000 Robux after tax?', `A 1,000 Robux sale leaves you ${keep(1000)} Robux after the ${pct}% fee. If you want to keep 1,000 Robux after tax, set your price to ${need(1000).toLocaleString('en-US')}.`],
      ['How do I calculate Robux after tax manually?', `Multiply the sale price by ${(1 - fee).toFixed(2)} and round down to the nearest whole Robux. To work backwards from a target payout, divide by ${(1 - fee).toFixed(2)} and round up.`],
      ['Why is 143 the price to keep 100 Robux?', `Because 143 × 0.70 = 100.1, which rounds down to 100. A price of 142 produces 99.4, which rounds down to 99 Robux.`],
      ['How much is 10,000 Robux after tax?', `From a 10,000 Robux sale, you keep ${keep(10000).toLocaleString('en-US')} Robux. To keep 10,000 Robux after tax, set the price to ${need(10000).toLocaleString('en-US')} Robux.`],
      ['Does Roblox take 30% on group payouts?', 'No. Group payouts from funds already inside a group do not incur an additional 30% fee; the 30% fee was already collected when the player made the original purchase.'],
      ['Can I convert my after-tax Robux to real currency?', 'Yes. Once your Earned Robux clear after the 30% fee, use our Robux to USD calculator to estimate your DevEx cash-out value.']
    ]
  },

  'robux-before-tax': {
    path: '/robux-before-tax',
    title: 'Robux Before Tax Calculator | Calculate Price Needed Before Fee',
    description: `Convert any sticker price into your net take-home or calculate the Robux before tax needed to cover Roblox's ${pct}% marketplace fee.`,
    h1: 'Robux Before Tax Calculator',
    mode: 'before',
    start: 1000,
    quickAnswer: `“Robux before tax” is the gross sticker price a player pays at checkout. At Roblox's ${pct}% marketplace fee, a 1,000 Robux before-tax price leaves you ${keep(1000)} Robux while ${1000 - keep(1000)} Robux goes to the platform.`,
    sections: [
      {
        h2: 'Understanding gross (before-tax) vs. net (after-tax) Robux',
        p: [
          `When you set a price on a Roblox gamepass or developer product, the number displayed to players in your shop is the before-tax price. That gross figure is what leaves the buyer's account, whereas your creator dashboard ultimately credits you with ${100 - pct}% of that amount.`,
          `Looking at before-tax prices in isolation is one of the fastest ways to miscalculate your game's revenue. If your experience generates 50,000 Robux in gross sales over a weekend, your actual earned balance is 35,000 Robux—a 15,000 Robux difference that directly impacts your ability to fund updates or hit DevEx minimums.`
        ],
        subs: [
          {
            h3: 'Why the 30% marketplace fee exists',
            p: [
              `Roblox's ${pct}% fee covers platform hosting, payment processing, fraud protection, server infrastructure, and developer tools. While players often call it a "tax," it is a platform revenue share documented in Roblox's creator monetization terms for passes and developer products.`
            ]
          },
          {
            h3: 'When different fee rates apply',
            p: [
              `If you sell Avatar Marketplace items (such as 3D clothing, accessories, or bundles) or earn affiliate commissions through in-experience catalog sales, Roblox uses different split percentages. You can adjust the percentage in the Settings tab of this calculator to model any custom fee from 0% to 99%.`
            ]
          }
        ]
      },
      {
        h2: 'How to calculate your payout from a before-tax price',
        p: [
          `Calculating what you keep from any before-tax price takes a single step: multiply the sticker price by ${(1 - fee).toFixed(2)} and drop any remainder. Follow these steps to audit your store prices:`
        ],
        ol: [
          `Type your item's sticker price into the Sale price in Robux box above.`,
          `Review the instant net payout and the exact Robux deducted by Roblox.`,
          `Check the DevEx dollar estimate underneath to see what that single sale contributes toward a real-money payout.`,
          `If you have an entire catalog of items, open the Bulk list tab and paste every before-tax price on its own line to calculate your combined net yield.`,
          `Need to work backwards from a net goal instead? Click the "Robux after tax" toggle at the top of the calculator.`
        ]
      },
      {
        h2: 'Auditing multiple before-tax prices in bulk',
        p: [
          `Many creators price an entire shop—say, five gamepasses at 49, 99, 249, 499, and 999 Robux—and estimate their total by taking 70% of the sum. Because each individual purchase rounds down to a whole Robux, auditing items one by one is more accurate than multiplying the combined total.`,
          `In the Bulk list tab, pasting 49, 99, 249, 499, and 999 calculates each item separately (${keep(49)}, ${keep(99)}, ${keep(249)}, ${keep(499)}, and ${keep(999)}), giving you the true per-sale payout rather than an optimistic average.`
        ]
      },
      {
        h2: 'How discounts affect before-tax margins',
        p: [
          `Lowering a before-tax price for a weekend event cuts your net Robux proportionally, which means you need noticeably higher sales volume to earn the same total:`
        ],
        ul: [
          `A 10% discount on a 1,000 Robux item drops the price to 900 and your net payout from ${keep(1000)} to ${keep(900)} (requiring 1.11× as many sales to break even).`,
          `A 25% discount drops the price to 750 and your payout to ${keep(750)} (requiring 1.33× as many sales).`,
          `A 50% discount cuts your payout in half to ${keep(500)}, requiring twice as many buyers just to match full-price revenue.`
        ]
      },
      {
        h2: 'Before-tax pricing tips for Roblox creators',
        p: [
          `Keep these practical guidelines in mind when setting sticker prices across your experience:`
        ],
        ul: [
          `Benchmark against player value: Price your pass around what players feel is fair before tax, then verify that the 70% net payout still meets your studio's revenue goals.`,
          `Watch odd-number rounding: Prices ending in 9 (like 99 or 199) give up an extra fraction of a Robux on every sale compared to clean multiples of 10.`,
          `Pair with currency tools: Once you know your net Robux from a before-tax price, check our Robux to USD or EUR calculators to translate earnings into real-world budgets.`
        ]
      }
    ],
    tableTitle: 'Sale price before tax vs. net payout',
    tableMode: 'keep',
    tableRows: [50, 100, 250, 500, 1000, 2500, 5000, 10000],
    faq: [
      ['What does Robux before tax mean?', 'It is the full sticker price a player pays at checkout before Roblox deducts its 30% marketplace fee on gamepasses and developer products.'],
      ['How much do I keep from 500 Robux before tax?', `From a 500 Robux sale before tax, you keep ${keep(500)} Robux and Roblox retains ${500 - keep(500)} Robux.`],
      ['How much is 2,000 Robux before tax after the 30% fee?', `Selling an item for 2,000 Robux before tax leaves you with ${keep(2000).toLocaleString('en-US')} Robux after the 30% fee.`],
      ['How do I find the before-tax price for a target payout?', 'Switch the calculator above to "Robux after tax" mode or open our Robux After Tax Calculator to enter your target net amount.'],
      ['Does Roblox apply the same fee to every item?', 'No. Passes and developer products use the 30% fee, while Marketplace avatar items and UGC accessories can have different creator revenue splits.'],
      ['Why does 99 Robux only give 69 instead of 70?', 'Because 99 × 0.70 = 69.3, and Roblox rounds payouts down to whole Robux, leaving you 69 Robux.']
    ]
  }
};

