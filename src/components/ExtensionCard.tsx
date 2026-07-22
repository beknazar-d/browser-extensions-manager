
import type { Extension } from "../types/extensions";

interface Props {
    extension: Extension
    onToggle: (id: string) => void
    onRemove:(id:string) => void
}

const ExtensionCard = ({ extension, onToggle,onRemove }: Props) => {

    const { logo, name, description, isActive, id } = extension;


    return (
        <div className="extension-card">
            <img className="extension-card__logo" src={logo} alt={name} />
            <div className="extension-card__content">
                <h3 className="extension-card__name">{name}</h3>
                <p className="extension-card__description">{description}</p>
            </div>
            <div>
                <button onClick={()=>onRemove(id)} className="remove-btn">Remove</button>
                <label className="toggle-switch">
                    <input
                        type="checkbox"
                        checked={isActive}
                        onChange={() => onToggle(id)}
                    />
                    <span className="toggle-switch__slider"></span>
                </label>
            </div>
        </div>
    )
}
export default ExtensionCard