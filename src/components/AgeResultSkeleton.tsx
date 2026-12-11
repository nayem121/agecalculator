/**
 * Skeleton shown while the AgeResult chunk loads (next/dynamic loading
 * state). It mirrors the result card's shape — age grid, tab bar, tab
 * content and action buttons — so the layout does not jump when the real
 * result appears. Pure animate-pulse blocks; no extra JavaScript.
 */
export default function AgeResultSkeleton() {
    return (
        <div className="space-y-6" aria-busy="true" aria-label="Loading age result">
            {/* Main Age Display skeleton */}
            <div className="card-gradient rounded-3xl p-8 shadow-strong">
                <div className="space-y-6">
                    <div className="h-8 w-64 mx-auto rounded-lg bg-gray-200 animate-pulse" />
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[0, 1, 2, 3].map((i) => (
                            <div key={i} className="bg-gray-100 p-6 rounded-2xl space-y-3">
                                <div className="h-8 w-8 mx-auto rounded-full bg-gray-200 animate-pulse" />
                                <div className="h-8 w-16 mx-auto rounded bg-gray-200 animate-pulse" />
                                <div className="h-4 w-12 mx-auto rounded bg-gray-200 animate-pulse" />
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Tab bar skeleton */}
            <div className="card-gradient rounded-2xl p-2 shadow-medium">
                <div className="flex flex-wrap gap-2">
                    {[0, 1, 2].map((i) => (
                        <div key={i} className="h-11 w-28 rounded-xl bg-gray-200 animate-pulse" />
                    ))}
                </div>
            </div>

            {/* Tab content skeleton */}
            <div className="card-gradient rounded-3xl p-8 shadow-strong">
                <div className="h-7 w-56 rounded bg-gray-200 animate-pulse mb-6" />
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="bg-gray-100 p-4 rounded-xl space-y-3">
                            <div className="h-6 w-6 mx-auto rounded-full bg-gray-200 animate-pulse" />
                            <div className="h-7 w-20 mx-auto rounded bg-gray-200 animate-pulse" />
                            <div className="h-4 w-14 mx-auto rounded bg-gray-200 animate-pulse" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Action buttons skeleton */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 h-12 rounded-lg bg-gray-200 animate-pulse" />
                <div className="flex-1 h-12 rounded-lg bg-gray-200 animate-pulse" />
            </div>
        </div>
    )
}
