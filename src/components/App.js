import React, { useState } from 'react';
import Step from './Step.jsx';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    model: "",
    car_price: "",
    card_info: "",
    expiry_date: ""
  });

  function handleChange(e) {
  setFormData({
    ...formData,
    [e.target.id]: e.target.value
  });
}


    function handleNext() {
      setCurrentStep(currentStep + 1);
  }   

  function handlePrevious() {
      setCurrentStep(currentStep - 1);
  }

  function handleSubmit(e) {
  e.preventDefault();
  console.log(formData);
}
  return (
    <div>
         <Step
      currentStep={currentStep}
      handleNext={handleNext}
      handlePrevious={handlePrevious}
      handleSubmit={handleSubmit}
      formData={formData}
      handleChange={handleChange}
    />
    </div>
  );
}

export default App;
