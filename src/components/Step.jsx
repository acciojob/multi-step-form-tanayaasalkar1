
import React from 'react';

function Step({
  currentStep,
  handleNext,
  handlePrevious,
  handleSubmit,
  formData,
  handleChange
}) {
  return (
    <form onSubmit={handleSubmit}>

      {currentStep === 1 && (
        <div>
          <input
            id="first_name"
            placeholder="First Name"
            value={formData.first_name}
            onChange={handleChange}
          />

          <input
            id="last_name"
            placeholder="Last Name"
            value={formData.last_name}
            onChange={handleChange}
          />

          <button type="button" onClick={handleNext}>
            Next
          </button>
        </div>
      )}

      {currentStep === 2 && (
        <div>
          <input
            id="model"
            placeholder="Car Model"
            value={formData.model}
            onChange={handleChange}
          />

          <input
            id="car_price"
            placeholder="Car Price"
            value={formData.car_price}
            onChange={handleChange}
          />

          <button type="button" onClick={handlePrevious}>
            Previous
          </button>

          <button type="button" onClick={handleNext}>
            Next
          </button>
        </div>
      )}

      {currentStep === 3 && (
        <div>
          <input
            id="card_info"
            placeholder="Card Information"
            value={formData.card_info}
            onChange={handleChange}
          />

          <input
            id="expiry_date"
            placeholder="Expiry Date"
            value={formData.expiry_date}
            onChange={handleChange}
          />

          <button type="button" onClick={handlePrevious}>
            Previous
          </button>

          <button type="submit">
            Submit
          </button>
        </div>
      )}

    </form>
  );
}

export default Step;
