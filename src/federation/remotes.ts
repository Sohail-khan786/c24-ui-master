export const REMOTES = {
  c24_ui_buy_car: {
    name: "c24_ui_buy_car",
    entry: "http://localhost:3001/remoteEntry.js",
  },

  c24_ui_sell_car: {
    name: "c24_ui_sell_car",
    entry: "http://localhost:3002/remoteEntry.js",
  },

  c24_ui_servicing_car: {
    name: "c24_ui_servicing_car",
    entry: "http://localhost:3003/remoteEntry.js",
  },

  c24_ui_loans_for_car: {
    name: "c24_ui_loans_for_car",
    entry: "http://localhost:3004/remoteEntry.js",
  },
} as const;
