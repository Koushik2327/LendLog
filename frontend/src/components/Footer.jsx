function Footer() {

    return (
        <footer className="footer">

            <div className="footer-container">

                <div className="footer-brand">
                    <h2>LendLog<span>.</span></h2>
                    <p>Lend responsibly. Track effortlessly.</p>
                </div>

                <div className="footer-info">
                    <p>
                        © {new Date().getFullYear()} LendLog.
                        All rights reserved.
                    </p>

                    <p>Built with MERN Stack</p>
                </div>

            </div>

        </footer>
    );
}

export default Footer;