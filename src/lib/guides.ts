export type Guide = {
  slug: string;
  title: string;
  summary: string;
  updated: string;
  sections: { heading: string; paragraphs?: string[]; list?: string[] }[];
  sources?: { label: string; url: string }[];
};

export const guides: Guide[] = [
  {
    slug: "compare-flight-prices",
    title: "How to compare flight prices without missing the extras",
    summary: "The cheapest fare on the page isn't always the cheapest trip. Use this quick method to compare the real cost.",
    updated: "2026-12-26",
    sections: [
      {
        heading: "Compare the whole trip, not the first price",
        paragraphs: ["Write down two or three flights you would actually take. For each one, add everything you will need to pay before you arrive."],
        list: [
          "The fare for every passenger",
          "Cabin and checked bags, in both directions",
          "Seat selection, if you need to sit together",
          "Travel to and from the airport, especially if it is far from the city",
          "A hotel or meals, if there is a long or overnight stop",
        ],
      },
      {
        heading: "A simple example",
        paragraphs: [
          "Imagine flight A costs $120, plus $45 for a bag and $30 to reach a distant airport. The trip costs $195.",
          "Flight B costs $165 with a bag included, plus $10 to reach a closer airport. The trip costs $175. Flight B looked more expensive, but it saves you $20.",
          "These numbers are only an example. Use the prices you see on the day.",
        ],
      },
      {
        heading: "Try small changes",
        list: [
          "Look a few days before and after your preferred date. The calendar in our flight search shows prices for some dates.",
          "Check other airports near your start and end points.",
          "Compare a return ticket with two one-way tickets.",
          "Compare a direct flight with one stop, and decide what your time is worth.",
        ],
      },
      {
        heading: "Before you pay",
        list: [
          "Check that names match each passenger's passport or ID.",
          "Check the date, the airport and whether the time is morning or evening.",
          "Check that the final price on the partner's website matches what you expected.",
          "Read the rules for changes and refunds.",
        ],
      },
    ],
  },
  {
    slug: "separate-tickets",
    title: "Flight connections: one booking or separate tickets?",
    summary: "Two cheap tickets can cost less than one booking, but you may carry the risk if the first flight is late.",
    updated: "2026-12-26",
    sections: [
      {
        heading: "What is the difference?",
        paragraphs: [
          "With one booking, your flights are sold together. If a delay makes you miss a connection, the airline will usually help you get on another flight.",
          "With separate tickets, each flight is its own trip. If the first one is late, the second airline may treat you as a no-show, and you may need to buy a new ticket.",
        ],
      },
      {
        heading: "Check these before you book separate tickets",
        list: [
          "Will you need to collect your bag and check it in again?",
          "Will you need to pass through immigration or security again? Check whether you need a visa or travel permit to do that.",
          "Do both flights use the same airport and terminal?",
          "When does check-in close for the second flight?",
          "Is there a later flight you could take, and what might it cost?",
        ],
      },
      {
        heading: "How to lower the risk",
        list: [
          "Leave much more time than you would on one booking. For a trip you can't miss, consider staying overnight.",
          "Travel with only a cabin bag, if you can.",
          "Avoid the last flight of the day for your second ticket.",
          "Check whether your travel insurance covers missed connections on separate tickets. Many policies have limits.",
        ],
      },
      {
        heading: "When is it worth it?",
        paragraphs: ["Separate tickets can make sense when the saving is large, you have plenty of time and you could afford a new ticket if something goes wrong. If any of those isn't true, one booking is usually the safer choice."],
      },
    ],
  },
  {
    slug: "24-hour-cancellation",
    title: "Can you cancel a US flight within 24 hours?",
    summary: "Often yes, if you booked directly with the airline. The US rule doesn't cover tickets bought through other travel sites.",
    updated: "2026-12-26",
    sections: [
      {
        heading: "The short answer",
        paragraphs: [
          "US rules give you a 24-hour safety net when you buy from an airline at least seven days before departure. The airline must offer one of two things: a full refund if you cancel within 24 hours, or a free 24-hour hold on the price before you pay. It doesn't have to offer both.",
        ],
      },
      {
        heading: "The part many travelers miss",
        paragraphs: [
          "The rule covers airlines. It does not cover tickets bought from online travel agencies or other third parties. Some of them offer a similar policy by choice, so read theirs before you pay.",
          "This matters on Flystead too, because some results take you to a travel agency instead of the airline. Check which company is selling the ticket.",
        ],
      },
      {
        heading: "What it doesn't include",
        list: [
          "Free changes. An airline can charge you to change a date or fix a name.",
          "Tickets bought less than seven days before departure, unless the airline's own policy is more generous.",
        ],
      },
      {
        heading: "If the airline cancels or changes your flight",
        paragraphs: [
          "This is a different rule. If the airline cancels your flight and you decide not to travel, you are entitled to a refund, even on a nonrefundable ticket.",
          "The same is true if you turn down a significant change. Examples are arriving at least three hours later on a domestic trip or six hours later on an international trip.",
        ],
      },
      {
        heading: "How to cancel in time",
        list: [
          "Find your confirmation email and check who sold you the ticket.",
          "Cancel on that company's website, and note the time.",
          "Choose a refund to your original payment method, not a credit.",
          "Save the cancellation email.",
        ],
      },
    ],
    sources: [{ label: "US Department of Transportation: Refunds", url: "https://www.transportation.gov/individuals/aviation-consumer-protection/refunds" }],
  },
  {
    slug: "baggage",
    title: "Baggage checklist: what to check before you fly",
    summary: "Avoid surprise fees at the airport, and know what must stay in your cabin bag.",
    updated: "2026-12-26",
    sections: [
      {
        heading: "Before you buy the ticket",
        list: [
          "Check what your fare includes. The cheapest fares may allow only a small bag that fits under the seat.",
          "Check the size and weight limits on the airline's own website. They depend on the airline, route and fare.",
          "Compare the price of adding a bag now with the price at the airport.",
          "If you fly with more than one airline, check each one and pack for the strictest limit.",
        ],
      },
      {
        heading: "Before you leave home",
        list: [
          "Measure your bag with the wheels and handles included.",
          "Weigh it after packing, and leave room for things you buy.",
          "Put your name and phone number inside the bag as well as outside.",
          "Keep medicine, documents, keys and valuables in your cabin bag.",
        ],
      },
      {
        heading: "Power banks and spare batteries",
        paragraphs: [
          "On US flights, power banks and spare lithium batteries must travel in the cabin, never in a checked bag. If staff take your cabin bag at the gate, remove them first and keep them with you.",
          "Batteries up to 100 watt-hours are generally allowed. You need the airline's approval for 101 to 160 watt-hours. Airlines can set stricter limits, so check before you fly.",
        ],
      },
      {
        heading: "Liquids",
        paragraphs: ["At US airport security, liquids in your cabin bag must be in containers of 3.4 ounces (100 milliliters) or less, and all of them must fit in one quart-size bag. There are exceptions, such as medicine and baby milk. Other countries may have different rules."],
      },
    ],
    sources: [
      { label: "FAA: Lithium batteries in baggage", url: "https://www.faa.gov/hazmat/packsafe/lithium-batteries" },
      { label: "TSA: Liquids, aerosols and gels rule", url: "https://www.tsa.gov/travel/security-screening/liquids-aerosols-gels-rule" },
    ],
  },
];
