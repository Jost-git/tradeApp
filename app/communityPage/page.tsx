export default function CommunitiesPage() {
    const communities = [
        { id: "wwu", name: "WWU Traders", members: 12, timeframe: "Woche", perf: "+5.1%" },
        { id: "friends", name: "Friends", members: 5, timeframe: "Monat", perf: "+12.3%" },
        { id: "derivate", name: "Hebel Crew", members: 8, timeframe: "Woche", perf: "-1.7%" },
    ];

    return (
        <main className="min-h-screen bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-800 text-zinc-50 flex flex-col items-center py-10 px-2">
            <div className="w-full max-w-xl">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-2xl font-bold tracking-tight">Communities</h1>
                    <a href="/" className="text-sm text-zinc-400 hover:text-zinc-200">Home</a>
                </div>

                <p className="text-zinc-400 text-sm mb-6">
                    Deine geschlossenen Gruppen. Klick eine Community an, um Rankings und die letzten Trades zu sehen.
                </p>

                <ul className="flex flex-col gap-4">
                    {communities.map((c) => (
                        <a
                            key={c.id}
                            href={`/communities/${c.id}`}
                            className="bg-zinc-900/70 hover:bg-zinc-900/90 transition rounded-xl shadow border border-zinc-800 px-5 py-4 flex items-center justify-between"
                        >
                            <div>
                                <div className="font-semibold text-lg">{c.name}</div>
                                <div className="text-xs text-zinc-400 mt-1">
                                    {c.members} Mitglieder • Zeitraum: {c.timeframe}
                                </div>
                            </div>
                            <div className={`font-bold ${c.perf.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                                {c.perf}
                            </div>
                        </a>
                    ))}
                </ul>

                <div className="text-xs text-zinc-500 mt-10 text-center">
                    Tipp: Später kommt hier „Community erstellen“ + Invite-Link.
                </div>
            </div>
        </main>
    );
}