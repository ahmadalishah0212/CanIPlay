import "../styles/Footer.css";

export default function Footer() {

    return (
        <section id = "Contact">

        <footer className="footer">

            <div className="footer-container">

                <div className="footer-logo">

                    <h2>🎮 CanIPlay</h2>

                    <p>Find out if your PC can run the latest games.</p>

                </div>
                <div className="footer-links">

    <a href="#Home">Home</a>

    <a href="#Browse">Browse Games</a>

    <a href="#Compatibility">Compatibility</a>

</div>

                <div className="footer-links">

                    <a href="#">GitHub  </a> 

                    <a href="#">  Email</a>

                </div>

            </div>

            <hr />

            <p className="copyright">

                Built with React • 2026

            </p>

        </footer>
</section>
    );

}