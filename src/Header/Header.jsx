import "./Header.css"

export default function Header({openCart}) {
    return (
        <div className="NavBar">
            <h1>The E-Commerce</h1>
            <div>
                <button className="headerbtn">temp</button>
                <button className="headerbtn" onClick={openCart}>Cart</button>
            </div>
        </div>
    );
}
