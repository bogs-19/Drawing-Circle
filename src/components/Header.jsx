function Header() {
    return (
        <header className="topbar">
            <div className="brand">
                <div className="brand-mark">NO!</div>

                <div className="brand-copy">
                    <strong>NEON ORBIT</strong>
                    <span>EXPERIMENTAL GRAPHICS LAB</span>
                </div>
            </div>

            <div className="nav-sticker">COMPUTER GRAPHICS / 001</div>

            <div className="nav-status">
                <span className="status-dot"></span>
                SYSTEM ONLINE
            </div>
        </header>
    );
}

export default Header;
