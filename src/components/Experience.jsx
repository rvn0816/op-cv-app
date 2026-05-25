import '../styles/Experience.css';

function Experience({ experienceEntries, isExperienceEditMode, onChange, onEdit, onSubmit, addExperienceEntry}) {
    if (isExperienceEditMode) {
        return (
            <form onSubmit={onSubmit} className="section-container">
                <h2>Practical Experience</h2>
                {experienceEntries.map((entry) => (
                    <div key={entry.id} className="experience-form-group">
                        <label>
                            Company Name:
                            <input
                                type="text"
                                name="companyName"
                                value={entry.companyName}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder="e.g. Google"
                            />
                        </label>

                        <label>
                            Position Title:
                            <input 
                                type="text"
                                name="positionTitle"
                                value={entry.positionTitle}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder="e.g. Senior Software Engineer"
                            />
                        </label>

                        <label>
                            Main Responsibilities:
                            <textarea
                                name="mainResponsibilities"
                                value={entry.mainResponsibilities}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder='Enter main responsibilities'
                            ></textarea>
                        </label>
                    </div>
                ))}
                <button type="submit" className="btn-submit">Save Experience</button>
                <button type="button" onClick={addExperienceEntry} className="btn-add">Add Experience Entry</button>
            </form>
        )
    };

    return (
        <div className="section-container">
            <h2>Practical Experience</h2>
            {experienceEntries.map((entry) => (
                <div key={entry.id} className="experience-preview-group">
                    <p><strong>Company Name:</strong> {entry.companyName}</p>
                    <p><strong>Position Title:</strong> {entry.positionTitle}</p>
                    <p><strong>Main Responsibilities:</strong> {entry.mainResponsibilities}</p>
                    <hr />
                </div>
            ))}
            <button type="button" onClick={onEdit} className="btn-edit">Edit Entry</button>
        </div>
    );
}

export default Experience;