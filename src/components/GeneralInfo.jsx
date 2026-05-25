import '../styles/GeneralInfo.css';

function GeneralInfo({ generalInfo, isEditMode, onChange, onSubmit, onEdit }) {
    // form view
    if (isEditMode) {
        return (
            <div className="section-container">
                <h2>General Information</h2>
                <form onSubmit={onSubmit} className="cv-form">
                    <div className="cv-form-group">
                        <label>
                            Name:
                            <input
                                type="text"
                                value={generalInfo.name}
                                onChange={onChange}
                                name="name"
                                placeholder="e.g. John Doe"
                            />
                        </label>
                        
                        <label>
                            Email:
                            <input 
                                type="email"
                                value={generalInfo.email}
                                onChange={onChange}
                                name="email"
                                placeholder="e.g. example@sample.com"
                            />
                        </label>

                        <label>
                            Phone:
                            <input
                                type="text"
                                value={generalInfo.phone}
                                onChange={onChange}
                                name="phone"
                                placeholder="e.g. 123-456-7890"
                            />
                        </label>
                    </div>
                    <button type="submit" className="btn-submit">Submit</button>
                </form>
            </div>
        );
    }
    // preview view
    return (
        <div className="section-container">
            <h2>General Information</h2>
            <div className="cv-preview">
                <p>Name: {generalInfo.name}</p>
                <p>Email: {generalInfo.email}</p>
                <p>Phone: {generalInfo.phone}</p>
                <hr />
            </div>
            <button className="btn-edit" onClick={onEdit}>Edit</button>
        </div>
    );
}

export default GeneralInfo;