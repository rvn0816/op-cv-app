import '../styles/Education.css';

function Education({ educationEntries, isEducationEditMode, onChange, onSubmit, onEdit, addEducationEntry }) {
    if (isEducationEditMode) {
        return (
            <form onSubmit={onSubmit} className="section-container">
                <h2>Educational Background</h2>
                {educationEntries.map((entry) => (
                    <div key={entry.id} className="education-form-group">
                        <label>
                            School Name:
                            <input 
                                type="text"
                                name="schoolName"
                                value={entry.schoolName}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder="Sample University"
                            />
                        </label>

                        <label>
                            Title of Study:
                            <input
                                type="text"
                                name="titleOfStudy"
                                value={entry.titleOfStudy}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder="e.g. Computer Science"
                            />
                        </label>

                        <label>
                            Date of Study:
                            <input
                                type="text"
                                name="dateOfStudy"
                                value={entry.dateOfStudy}
                                onChange={(event) => onChange(entry.id, event)}
                                placeholder="e.g. 2023"
                            />
                        </label>
                    </div>
                ))}
                <button type="submit" className="btn-submit">Save Education</button>
                <button type="button" onClick={addEducationEntry} className="btn-add">Add Education Entry</button>
            </form>
        );
    }

    return (
        <div className="section-container">
            <h2>Educational Background</h2>
            {educationEntries.map((entry) => (
                <div key={entry.id} className="education-preview-group">
                    <p><strong>School Name:</strong> {entry.schoolName}</p>
                    <p><strong>Title of Study:</strong> {entry.titleOfStudy}</p>
                    <p><strong>Date of Study:</strong> {entry.dateOfStudy}</p>
                    <hr />
                </div>
            ))}
            <button type="button" onClick={onEdit} className="btn-edit">Edit Entry</button>
        </div>
    );
}

export default Education;