import React, { useState } from 'react';

function PredictorForm() {
  const [formData, setFormData] = useState({
    Time_spent_Alone: '',
    Social_event_attendance: '',
    Going_outside: '',
    Friends_circle_size: '',
    Post_frequency: '',
    Stage_fear: '',
    Drained_after_socializing: '',
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      // Convert Yes/No to 1/0 for boolean fields
      const payload = {
        ...formData,
        Stage_fear: formData.Stage_fear === 'Yes' ? 1 : 0,
        Drained_after_socializing: formData.Drained_after_socializing === 'Yes' ? 1 : 0,
      };

      const response = await fetch('http://localhost:5000/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      if (data.error) {
        setError(data.error);
      } else {
        setResult({
          personality: data.personality,
          label: data.label
        });
      }
    } catch (error) {
      setError('Error connecting to the server. Make sure the Flask backend is running on http://localhost:5000');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white bg-opacity-90 text-gray-800 p-6 rounded-lg shadow-lg max-w-xl overlay">
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Are You an Introvert or Extrovert?</h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Time Spent Alone */}
        <div>
          <label htmlFor="Time_spent_Alone" className="block text-sm font-medium text-gray-700">
            Time Spent Alone (hours/day)
          </label>
          <input
            type="number"
            id="Time_spent_Alone"
            name="Time_spent_Alone"
            step="0.1"
            min="0"
            max="24"
            required
            value={formData.Time_spent_Alone}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Social Event Attendance */}
        <div>
          <label htmlFor="Social_event_attendance" className="block text-sm font-medium text-gray-700">
            Social Event Attendance (per week)
          </label>
          <input
            type="number"
            id="Social_event_attendance"
            name="Social_event_attendance"
            step="0.1"
            min="0"
            max="20"
            required
            value={formData.Social_event_attendance}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Going Outside */}
        <div>
          <label htmlFor="Going_outside" className="block text-sm font-medium text-gray-700">
            Going Outside (times/week)
          </label>
          <input
            type="number"
            id="Going_outside"
            name="Going_outside"
            step="0.1"
            min="0"
            max="20"
            required
            value={formData.Going_outside}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Friends Circle Size */}
        <div>
          <label htmlFor="Friends_circle_size" className="block text-sm font-medium text-gray-700">
            Friends Circle Size
          </label>
          <input
            type="number"
            id="Friends_circle_size"
            name="Friends_circle_size"
            step="0.1"
            min="0"
            max="50"
            required
            value={formData.Friends_circle_size}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Post Frequency */}
        <div>
          <label htmlFor="Post_frequency" className="block text-sm font-medium text-gray-700">
            Post Frequency (per week)
          </label>
          <input
            type="number"
            id="Post_frequency"
            name="Post_frequency"
            step="0.1"
            min="0"
            max="20"
            required
            value={formData.Post_frequency}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Stage Fear */}
        <div>
          <label htmlFor="Stage_fear" className="block text-sm font-medium text-gray-700">
            Do you have stage fear?
          </label>
          <select
            id="Stage_fear"
            name="Stage_fear"
            required
            value={formData.Stage_fear}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {/* Drained After Socializing */}
        <div>
          <label htmlFor="Drained_after_socializing" className="block text-sm font-medium text-gray-700">
            Do you feel drained after socializing?
          </label>
          <select
            id="Drained_after_socializing"
            name="Drained_after_socializing"
            required
            value={formData.Drained_after_socializing}
            onChange={handleChange}
            className="mt-1 block w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Predicting...' : 'Predict Personality'}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="mt-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="mt-6 p-4 bg-green-100 border border-green-400 text-green-700 rounded text-center">
          <p className="text-xl font-semibold">
            You are an <span className="text-2xl font-bold text-green-800">{result.personality}</span>!
          </p>
        </div>
      )}
    </div>
  );
}

export default PredictorForm;
