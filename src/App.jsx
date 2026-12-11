import { useState } from "react";
import { movies } from "./constants/dataMovie";
import SurveyForm from "./components/SurveyFrom";
import { validateSurvey } from "./utils/validation";
import SurveySummary from "./components/SurveySummary";

function App() {
  const [formData, setFormData] = useState({name: "",email: "",selectedMovie: "",comment: "",});
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
  
    setFormData({...formData,[name]: value,});
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  
    const validationErrors = validateSurvey(formData);
  
    setErrors(validationErrors);
  
    if (Object.keys(validationErrors).length > 0) {
      return;
    }
    
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      selectedMovie: "",
      comment: "",
    });
  
    setErrors({});
    setIsSubmitted(false);
  };

  

  return (
    <div className="min-h-screen bg-black text-white flex justify-center items-start px-4 py-6 sm:py-10">
  
      <div className="w-full max-w-md">
        {isSubmitted ? (
          <SurveySummary
            formData={formData}
            movies={movies}
            onRestart={handleReset}
          />
        ) : (
          <SurveyForm
            movies={movies}
            name={formData.name}
            email={formData.email}
            selectedMovie={formData.selectedMovie}
            comment={formData.comment}
            errors={errors}
            onNameChange={handleChange}
            onEmailChange={handleChange}
            onMovieChange={handleChange}
            onCommentChange={handleChange}
            onSubmit={handleSubmit}
            onReset={handleReset}
          />
        )}
      </div>
  
    </div>
  );
  
  

}

export default App;
