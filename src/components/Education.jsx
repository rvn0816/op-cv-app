// --- list educational attainment ---
<ul>
    {education.entries.map((edu) => (
        <li key={edu.id}>
            <p>{edu.schoolName}</p>
        </li>
    ))}
</ul>