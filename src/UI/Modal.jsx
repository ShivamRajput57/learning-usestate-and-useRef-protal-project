
import './Modal.css'

function Model({show  ,close ,children}){
    if (!show){
        return null;
    }
    return(
        <div className="backDrop" onClick={close}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>{children}</div>

        </div>
        
    )
}

export default Model