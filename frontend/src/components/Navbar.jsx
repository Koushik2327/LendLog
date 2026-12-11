function Navbar() {
    return (
        <header className="navbar">
            <div className="nav-container">

                <div className="brand">
                    <div className="brand-logo">L</div>

                    <div>
                        <h1>LendLog<span>.</span></h1>
                        <p>Borrowed Item Tracker</p>
                    </div>
                </div>

                <nav>
                    <a href="#dashboard">Dashboard</a>
                </nav>

            </div>
        </header>
    );
}

export default Navbar;