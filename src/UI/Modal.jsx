
import './Modal.css'

function Model({showCart  ,closeCart ,children}){
    if (!showCart){
        return null;
    }
    return(
        <div className="backDrop" onClick={closeCart}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>{children}</div>

        </div>
        
    )
}

export default Model