const statuses = [
    { value: "All", label: "All statuses" },
    { value: "Borrowed", label: "Borrowed" },
    { value: "Returned", label: "Returned" },
    { value: "Overdue", label: "Overdue" }
];

function SearchFilter({ search, setSearch, statusFilter, setStatusFilter }) {
    function handleReset() {
        setSearch("");
        setStatusFilter("All");
    }

    return (
        <section className="search-filter" aria-label="Item filters">
            <div className="search-filter-field">
                <label htmlFor="search">Search items</label>
                <div className="search-filter-input">
                    <span className="search-filter-icon" aria-hidden="true" />
                    <input
                        id="search"
                        type="search"
                        placeholder="Search by item or borrower"
                        value={search}
                        onChange={event => setSearch(event.target.value)}
                    />
                </div>
            </div>

            <fieldset className="search-filter-status">
                <legend>Status</legend>
                <div className="search-filter-options">
                    {statuses.map(({ value, label }) => (
                        <label className="search-filter-option" key={value}>
                            <input
                                type="radio"
                                name="statusFilter"
                                value={value}
                                checked={statusFilter === value}
                                onChange={() => setStatusFilter(value)}
                            />
                            <span data-status={value}>{label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <button
                type="button"
                className="search-filter-reset"
                disabled={!search && statusFilter === "All"}
                onClick={handleReset}
            >
                Clear filters
            </button>
        </section>
    );
}

export default SearchFilter;
