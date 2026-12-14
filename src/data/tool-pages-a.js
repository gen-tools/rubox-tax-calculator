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
    quickAnswer: `For your own pass or Developer Product, this calculator uses Roblox's standard ${pct}% Marketplace Fee model. To estimate the price for a target, divide by ${(1 - fee).toFixed(2)} and round up. Under the calculator's rounding assumption, a target of 1,000 Robux requires ${need(1000).toLocaleString('en-US')} Robux, while a 1,000 Robux price estimates to ${keep(1000)}.`,
    sections: [
      {
        h2: 'What "Robux after tax" actually means',
        p: [
          `For a pass or Developer Product you own, Roblox documents a ${pct}% Marketplace Fee and a ${100 - pct}% creator share. Other sales—such as affiliate sales and avatar Marketplace items—can use different splits. This calculator's "Robux after tax" result is an estimate of that standard case.`,
          `Use the estimated creator share when you budget for a game update, collaborator payment, or DevEx goal, then compare it with your Roblox transaction record. A gross sale total is not the same as your Earned Robux balance.`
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
              `This calculator models the creator share as a whole Robux amount rounded down after the fee. Under that assumption, if you want to keep 100 Robux, dividing 100 by 0.70 gives 142.857: a price of 142 models 99 Robux, while ${need(100)} models 100. Check your transaction records to confirm the actual credited amount.`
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
          `Read the large result to see the minimum price under this calculator's model for your pass or developer product.`,
          `Use the split bar as a visual estimate of the modeled platform fee and creator share.`,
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
          `Forgetting pending Robux: Sale proceeds may remain pending before they become available. The hold varies by transaction; check your Roblox transaction history rather than assuming a fixed number of days.`,
          `Estimating DevEx from gross sales: Always run your numbers through Robux after tax first, then convert the net Earned Robux into USD or local currency.`
        ]
      }
    ],
    tableTitle: 'Target Robux after tax vs. price to set',
    tableMode: 'need',
    tableRows: [50, 100, 250, 500, 1000, 2500, 5000, 10000],
    faq: [
      ['How much does this calculator estimate from a 1,000 Robux sale?', `For a pass or Developer Product you own, this calculator estimates ${keep(1000)} Robux from a 1,000 Robux price under its standard ${pct}% fee model. To target 1,000, it estimates a price of ${need(1000).toLocaleString('en-US')}.`],
      ['How do I estimate Robux after the fee?', `For this calculator's standard pass and developer product model, multiply the sale price by ${(1 - fee).toFixed(2)}. The tool models any fractional result by rounding down; use Roblox transaction details for the credited amount. To estimate a price for a target, divide the target by ${(1 - fee).toFixed(2)} and round up.`],
      ['Why does this calculator show 143 to target 100 Robux?', `At the modeled 70% creator share, 143 × 0.70 = 100.1, while 142 × 0.70 = 99.4. The calculator rounds its estimate down; check transaction records for Roblox's actual credited amount.`],
      ['How much is 10,000 Robux after tax?', `From a 10,000 Robux sale, you keep ${keep(10000).toLocaleString('en-US')} Robux. To keep 10,000 Robux after tax, set the price to ${need(10000).toLocaleString('en-US')} Robux.`],
      ['Does a group payout have another marketplace fee?', 'A group payout distributes existing group funds; it is separate from the transaction that originally earned those funds. Whether funds count as Earned Robux for DevEx depends on their source and Roblox review.'],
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
    quickAnswer: `“Robux before tax” is the listed price before applying this calculator's standard ${pct}% Marketplace Fee model for a pass or Developer Product you own. A 1,000 Robux price estimates to ${keep(1000)} Robux for the creator under that model.`,
    sections: [
      {
        h2: 'Understanding gross (before-tax) vs. net (after-tax) Robux',
        p: [
          `For a pass or developer product you own, this calculator treats the listed amount as the before-fee price and estimates a 70% creator share. Affiliate sales and other item types may use different splits, so confirm the transaction type before applying this model.`,
          `For example, 50,000 Robux in eligible gross sales would produce a 35,000 Robux share under the standard 70% model, before any other adjustments. Use Earned Robux records—not a gross sales total—when checking DevEx progress.`
        ],
        subs: [
          {
            h3: 'Why the 30% marketplace fee exists',
            p: [
              `For your own passes and developer products, Roblox documents a 30% Marketplace Fee, so the creator receives 70% of Robux spent. This is a platform revenue share, not a government tax. Affiliate sales and other item types can have different splits.`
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
          `For the standard creator-owned pass and developer product case, this calculator estimates your share by multiplying the listed price by ${(1 - fee).toFixed(2)}. It models any fractional result by dropping the remainder; Roblox's transaction record is authoritative.`
        ],
        ol: [
          `Type your item's sticker price into the Sale price in Robux box above.`,
          `Review the estimated creator share and compare it with the amount recorded by Roblox.`,
          `Check the DevEx dollar estimate underneath to see what that single sale contributes toward a real-money payout.`,
          `If you have an entire catalog of items, open the Bulk list tab and paste every before-tax price on its own line to calculate your combined net yield.`,
          `Need to work backwards from a net goal instead? Click the "Robux after tax" toggle at the top of the calculator.`
        ]
      },
      {
        h2: 'Auditing multiple before-tax prices in bulk',
        p: [
              `For a shop with prices such as 49, 99, 249, 499, and 999 Robux, this calculator models the creator share for each listed price separately. That differs from applying 70% once to the combined total if the model rounds each item down.`,
              `The Bulk list shows those modeled amounts (${keep(49)}, ${keep(99)}, ${keep(249)}, ${keep(499)}, and ${keep(999)}). Treat them as estimates and compare them with Roblox's transaction records.`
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
          `Benchmark against player value: Price your own pass around what players feel is fair, then use the 70% share as a planning estimate for your net proceeds.`,
          `Watch the calculator's rounding assumption: Prices ending in 9 can produce fractional results under the 70% model; compare estimates with transaction records.`,
          `Pair with currency tools: Once you know your net Robux from a before-tax price, check our Robux to USD or EUR calculators to translate earnings into real-world budgets.`
        ]
      }
    ],
    tableTitle: 'Sale price before tax vs. net payout',
    tableMode: 'keep',
    tableRows: [50, 100, 250, 500, 1000, 2500, 5000, 10000],
    faq: [
      ['What does Robux before tax mean?', 'It is the listed price before applying this calculator’s standard 30% Marketplace Fee model for your own passes and developer products. Other sale types can have different splits.'],
      ['How much do I keep from 500 Robux before tax?', `From a 500 Robux sale before tax, you keep ${keep(500)} Robux and Roblox retains ${500 - keep(500)} Robux.`],
      ['How much is 2,000 Robux before tax after the 30% fee?', `For your own pass or Developer Product, this calculator estimates ${keep(2000).toLocaleString('en-US')} Robux from a listed price of 2,000 Robux. Its rounding is a model assumption; check your transaction record for the actual credited amount.`],
      ['How do I find the before-tax price for a target payout?', 'Switch the calculator above to "Robux after tax" mode or open our Robux After Tax Calculator to enter your target net amount.'],
      ['Does Roblox apply the same fee to every item?', 'No. Passes and developer products use the 30% fee, while Marketplace avatar items and UGC accessories can have different creator revenue splits.'],
      ['Why does this estimate show 69 from 99 Robux?', 'This calculator models 99 × 0.70 as 69.3 and rounds the estimate down to 69. Check Roblox’s transaction record for the amount actually credited.']
    ]
  }
};

