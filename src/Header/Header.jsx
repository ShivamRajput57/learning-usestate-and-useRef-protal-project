import "./Header.css"

export default function Header({openCart, openProduct}) {
    return (
        <div className="NavBar">
            <h1>The E-Commerce</h1>
            <div>
                <button className="headerbtn" onClick={openProduct}>Add Product</button>
                <button className="headerbtn" onClick={openCart}>Cart</button>
            </div>
        </div>
    );
}
