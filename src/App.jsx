import { useState } from 'react';
import GeneralInfo from './components/GeneralInfo.jsx';
import Education from './components/Education.jsx';
import Experience from './components/Experience.jsx';

export default function App() {
  // ===================================
  // === General Information Section ===
  // ===================================
  const [generalInfo, setGeneralInfo] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [isEditMode, setIsEditMode] = useState(true);

  // handler funcations for general info
  const handleGeneralChange = (event) => {
    const { name, value } = event.target;

    setGeneralInfo({
      ...generalInfo,
      [name]: value
    });
  };

  const handleGeneralSubmit = (event) => {
    event.preventDefault();
    setIsEditMode(false);
  };

  const handleGeneralEdit = () => {
    setIsEditMode(true);
  };


  // ======================================
  // === Educational Background Section ===
  // ======================================

  // handle education entries
  const [educationEntries, setEducationEntries] = useState([
    { id: crypto.randomUUID(), schoolName: '', titleOfStudy: '', dateOfStudy: '' }
  ]);

  const [isEducationEditMode, setIsEducationEditMode] = useState(true);

  // update school record
  const handleEducationChange = (id, event) => {
    const { name, value } = event.target;

    const updatedEntries = educationEntries.map((entry) => {
      if (entry.id === id) {
        return { ...entry, [name]: value};
      }
      return entry;
    });

    setEducationEntries(updatedEntries);
  };

  // add school entry
  const addEducationEntry = () => {
    setEducationEntries([
      ...educationEntries,
      { id: crypto.randomUUID(), schoolName: '', titleOfStudy: '', dateOfStudy: '' }
    ])
  };

  const handleEducationSubmit = (event) => {
    event.preventDefault();

    const cleanedEntries = educationEntries.filter(
      (entry) => entry.schoolName.trim() !== '' &&
        entry.titleOfStudy.trim() !== '' &&
        entry.dateOfStudy.trim() !== ''
    );

    setEducationEntries(cleanedEntries);
    setIsEducationEditMode(false);
  };

  const handleEducationEdit = () => {
    setIsEducationEditMode(true);
  };


  // =====================================
  // === Practical Experience Section ====
  // =====================================

  // handle practical experience
  const [experienceEntries, setExperienceEntries] = useState([
    { id: crypto.randomUUID(), companyName: '', positionTitle: '', mainResponsibilities: '', dateOfService: '' }
  ]);

  const [isExperienceEditMode, setIsExperienceEditMode] = useState(true);

  // update practical experience record
  const handleExperienceChange = (id, event) => {
    const { name, value } = event.target;

    const updatedEntries = experienceEntries.map((entry) => {
      if (entry.id === id) {
        return { ...entry, [name]: value};
      }
      return entry;
    });

    setExperienceEntries(updatedEntries);
  };

  // add experience entry
  const addExperienceEntry = () => {
    setExperienceEntries([
      ...experienceEntries,
      { id: crypto.randomUUID(), companyName: '', positionTitle: '', mainResponsibilities: '', dateOfService: '' }
    ])
  }

  const handleExperienceSubmit = (event) => {
    event.preventDefault();


    const cleanedEntries = experienceEntries.filter(
      (entry) => entry.companyName.trim() !== '' &&
        entry.positionTitle.trim() !== '' &&
        entry.mainResponsibilities.trim() !== '' &&
        entry.dateOfService.trim() !== ''
    );

    setExperienceEntries(cleanedEntries);
    setIsExperienceEditMode(false);
  };

  const handleExperienceEdit = () => {
    setIsExperienceEditMode(true);
  };

  // ======================
  // === Main Container ===
  // ======================
  return (
    <div className="main-container">
      <GeneralInfo
        generalInfo={generalInfo}
        isEditMode={isEditMode}
        onChange={handleGeneralChange}
        onSubmit={handleGeneralSubmit} 
        onEdit={handleGeneralEdit}
      />

      <Education 
        educationEntries={educationEntries}
        isEducationEditMode={isEducationEditMode}
        onChange={handleEducationChange}
        onSubmit={handleEducationSubmit}
        onEdit={handleEducationEdit}
        addEducationEntry={addEducationEntry}
      />

      <Experience 
        experienceEntries={experienceEntries}
        isExperienceEditMode={isExperienceEditMode}
        onChange={handleExperienceChange}
        onSubmit={handleExperienceSubmit}
        onEdit={handleExperienceEdit}
        addExperienceEntry={addExperienceEntry}
      />
    </div>
  );
}