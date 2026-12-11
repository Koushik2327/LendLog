function ItemList({ items, onEdit, onDelete, onReturn, busy }) {

    function getStatus(item) {

        if (item.status === "Returned") {
            return "Returned";
        }

        const now = new Date();

        const today =
            now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0");

        if (item.returnDate < today) {
            return "Overdue";
        }

        return "Borrowed";
    }

    return (
        <section className="items-section">

            <div className="section-heading">
                <h2>All Items</h2>
                <p>{items.length} records available</p>
            </div>

            {items.length === 0 ? (

                <div className="empty-state">
                    <h3>No items found</h3>

                    <p>
                        Add your first borrowed item to get started.
                    </p>
                </div>

            ) : (

                <div className="table-container">

                    <table className="items-table">

                        <thead>
                            <tr>
                                <th>Item Name</th>
                                <th>Borrower</th>
                                <th>Borrowed Date</th>
                                <th>Return Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {items.map(item => (

                                <tr key={item._id}>

                                    <td className="item-name">
                                        {item.itemName}
                                    </td>

                                    <td>{item.borrowerName}</td>

                                    <td>{item.borrowedDate}</td>

                                    <td>{item.returnDate}</td>

                                    <td>
                                        <span className={
                                            `status-badge ${getStatus(item).toLowerCase()}`
                                        }>
                                            {getStatus(item)}
                                        </span>
                                    </td>

                                    <td>
                                        <div className="action-buttons">

                                            <button
                                                className="edit-btn"
                                                onClick={() => onEdit(item)}
                                                disabled={busy}
                                            >
                                                Edit
                                            </button>

                                            {item.status !== "Returned" && (
                                                <button
                                                    className="return-btn"
                                                    onClick={() => onReturn(item)}
                                                    disabled={busy}
                                                >
                                                    Return
                                                </button>
                                            )}

                                            <button
                                                className="delete-btn"
                                                onClick={() => onDelete(item._id)}
                                                disabled={busy}
                                            >
                                                Delete
                                            </button>

                                        </div>
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

            )}

        </section>
    );
}

export default ItemList;