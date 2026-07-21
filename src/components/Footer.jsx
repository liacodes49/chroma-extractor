function Footer() {
    return (
        <footer className="site-footer">
            <p>
                © {new Date().getFullYear()} Chroma • Built by{' '}
                <a
                    href="https://github.com/liacodes49"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Alia
                </a>
            </p>
        </footer>
    );
}

export default Footer;