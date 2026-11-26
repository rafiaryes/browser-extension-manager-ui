import { useExtension } from '../context/useExtension'
import type { FilterType } from '../types'

const filters: FilterType[] = ['all', 'active', 'inactive']

export function FilterBar() {
    const { filter, setFilter } = useExtension()

    return (
        <section className='flex flex-col items-center gap-4 md:flex-row md:justify-between mt-10 mb-8'>
            <h1 className='text-3xl font-bold tracking-tight'>Extensions List</h1>
            <div className="flex items-center gap-3">
                {filters.map((item) => {
                    const isSelected = filter === item

                    return (
                        <button
                            key={item}
                            type="button"
                            aria-pressed={isSelected}
                            onClick={() => setFilter(item)}
                            className={`px-5 py-2 rounded-full text-base font-medium border cursor-pointer capitalize transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 ${isSelected
                                    ? 'bg-red-700 text-neutral-0 border-red-700 hover:bg-red-500 dark:bg-red-400 dark:text-neutral-900 dark:border-red-400 dark:hover:bg-red-500'
                                    : 'bg-neutral-0 text-neutral-900 border-neutral-200 shadow-xs hover:text-neutral-600 dark:bg-neutral-700 dark:text-neutral-0 dark:border-neutral-600 dark:hover:bg-neutral-600'
                                }`}
                        >
                            {item}
                        </button>
                    )
                })}
            </div>
        </section>
    )
}