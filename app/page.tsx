const weeklyRecap = {
  performance: 7.4, // %
  trades: 18,
  topTrade: {
    stock: "Nvidia",
    symbol: "NVDA",
    pnl: "+18.6%",
    type: "Spot",
  },
};

const socialFeed = [
  {
    user: "tradermax",
    stock: "Tesla",
    symbol: "TSLA",
    performance: "+13.2%",
    type: "Hebel",
  },
  {
    user: "lena_trades",
    stock: "Microsoft",
    symbol: "MSFT",
    performance: "-2.4%",
    type: "Spot",
  },
  {
    user: "finflo",
    stock: "Meta Platforms",
    symbol: "META",
    performance: "+4.5%",
    type: "Spot",
  },
  {
    user: "daywalker92",
    stock: "Amazon",
    symbol: "AMZN",
    performance: "+9.1%",
    type: "Hebel",
  },
  {
    user: "ceecee",
    stock: "SAP",
    symbol: "SAP",
    performance: "-3.8%",
    type: "Spot",
  },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-800 flex flex-col items-center py-10 px-2 sm:px-0 font-sans">
      {/* Header */}
      <h1 className="text-zinc-50 font-bold text-2xl tracking-tight mb-8 mt-4">
        Tradesphere
      </h1>

      {/* Weekly Trading Recap */}
      <section className="w-full max-w-xl mb-8">
        <div className="bg-gradient-to-tr from-indigo-900/60 via-zinc-900/95 to-zinc-800/90 border border-zinc-700 rounded-2xl shadow-lg p-7 flex flex-col gap-6">
          <span className="uppercase text-xs font-semibold tracking-widest text-indigo-400 mb-2">
            Weekly Trading Recap
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div>
              <div className={classNames(
                "text-3xl font-bold",
                weeklyRecap.performance >= 0 ? "text-green-400" : "text-red-400"
              )}>
                {weeklyRecap.performance >= 0 ? "+" : ""}
                {weeklyRecap.performance}%
              </div>
              <div className="text-zinc-400 text-xs mt-1">Gesamt-Performance</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-zinc-50">{weeklyRecap.trades}</div>
              <div className="text-zinc-400 text-xs mt-1">Trades diese Woche</div>
            </div>
            <div>
              <div className="text-zinc-50 text-lg font-medium flex items-center justify-center gap-2">
                <span className="bg-indigo-700/70 px-2 py-1 rounded-lg text-xs font-bold tracking-widest">
                  {weeklyRecap.topTrade.symbol}
                </span>
                <span>
                  {weeklyRecap.topTrade.pnl}
                </span>
              </div>
              <div className="text-zinc-400 text-xs mt-1">Top Trade: {weeklyRecap.topTrade.stock}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Feed */}
      <section className="w-full max-w-xl">
        <h2 className="text-lg font-semibold text-zinc-200 mb-4 tracking-tight">
          Social Feed
        </h2>
        <ul className="flex flex-col gap-4">
          {socialFeed.map((entry, idx) => (
            <li
              key={idx}
              className="bg-zinc-900/70 hover:bg-zinc-900/90 transition rounded-xl shadow border border-zinc-800 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <span className="bg-zinc-800 text-zinc-300 font-semibold px-3 py-1 rounded-lg text-sm">
                  @{entry.user}
                </span>
                <span className="text-zinc-50 font-medium text-lg">
                  {entry.stock}
                  <span className="text-indigo-400 text-xs font-bold ml-2">{entry.symbol}</span>
                </span>
              </div>
              <div className="flex items-center gap-6 mt-2 sm:mt-0">
                <span
                  className={classNames(
                    "font-semibold text-base",
                    entry.performance.startsWith("+") ? "text-green-400" : "text-red-400"
                  )}
                >
                  {entry.performance}
                </span>
                <span
                  className={classNames(
                    "text-xs uppercase tracking-wide px-2 py-1 rounded-md font-bold",
                    entry.type === "Spot"
                      ? "bg-indigo-800 text-indigo-300"
                      : "bg-pink-900 text-pink-200"
                  )}
                >
                  {entry.type}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>
      <footer className="w-full max-w-xl text-xs text-zinc-500 mt-10 text-center pt-6 border-t border-zinc-800">
        Mit ❤️ gebaut für Social Traders.
      </footer>
    </main>
  );
}
