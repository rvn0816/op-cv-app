import { useState } from 'react';
import GeneralInfo from './components/GeneralInfo.jsx';

export default function App() {
  // --- General Information ---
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
  }

  const handleGeneralSubmit = () => {
    setIsEditMode(false);
  }

  const handleGeneralEdit = () => {
    setIsEditMode(true);
  }

  return (
    <GeneralInfo
      generalInfo={generalInfo}
      isEditMode={isEditMode}
      onChange={handleGeneralChange}
      onSubmit={handleGeneralSubmit} 
      onEdit={handleGeneralEdit}
    />
  );
}





// --- Educational Background ---
// const [education, setEducation] = useState({
//   isEditMode: true,
//   entries: []
// });

// // add new school object
// const handleEducationAdd = (event) => {
//   const newEntry = event.target.value;
//   setEducation({
//     ...education,
//     entries: [...education.entries, newEntry]
//   });
// }