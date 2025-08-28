import React, { useState } from 'react';

const Weather = () => {
    const getTodayDate = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = (today.getMonth() + 1).toString().padStart(2, '0');
        const day = today.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    const [forecasts, setForecasts] = useState([]);
    const [formData, setFormData] = useState({
        city: '',
        country: '',
        date: '',
        weather: '',
        description: '',
    });
    const [editingIndex, setEditingIndex] = useState(null);

    const downloadForecastsAsJson = (dataToDownload) => {
        const jsonString = JSON.stringify(dataToDownload, null, 2);
        const blob = new Blob([jsonString], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'weather_forecasts.json';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let updatedForecasts;
        if (editingIndex !== null) {
            updatedForecasts = [...forecasts];
            updatedForecasts[editingIndex] = formData;
            setForecasts(updatedForecasts);
            setEditingIndex(null);
        } else {
            const isDuplicate = forecasts.some(
                (forecast) =>
                    forecast.city === formData.city &&
                    forecast.country === formData.country &&
                    forecast.date === formData.date &&
                    forecast.weather === formData.weather &&
                    forecast.description === formData.description
            );
            if (isDuplicate) {
                setFormData({
                    city: '',
                    country: '',
                    date: '',
                    weather: '',
                    description: '',
                });
                return;
            }
            updatedForecasts = [...forecasts, formData];
            setForecasts(updatedForecasts);
        }
        setFormData({
            city: '',
            country: '',
            date: '',
            weather: '',
            description: '',
        });
    };

    const handleEdit = (index) => {
        const itemToEdit = forecasts[index];
        setFormData(itemToEdit);
        setEditingIndex(index);
    };

    const handleDelete = (index) => {
        const updatedForecasts = forecasts.filter((_, i) => i !== index);
        setForecasts(updatedForecasts);
        if (editingIndex === index) {
            setEditingIndex(null);
            setFormData({
                city: '',
                country: '',
                date: '',
                weather: '',
                description: '',
            });
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-6 lg:p-8 font-['Inter']">
            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-xl p-6 sm:p-8">
                <h1 className="text-3xl sm:text-4xl font-extrabold text-center text-blue-700 mb-8 rounded-lg p-2 shadow-md">
                    Weather Forecast Application 🌤️
                </h1>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 p-6 bg-blue-50 rounded-lg shadow-inner">
                    <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} required className="p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" aria-label="City"/>
                    <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} required className="p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" aria-label="Country"/>
                    <input type="date" name="date" value={formData.date} onChange={handleChange} required min={getTodayDate()} className="p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" aria-label="Date"/>
                    <input type="text" name="weather" placeholder="Weather (e.g., Sunny, Cloudy)" value={formData.weather} onChange={handleChange} required className="p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200" aria-label="Weather"/>
                    <input type="text" name="description" placeholder="Description (e.g., Mostly sunny with light breeze)" value={formData.description} onChange={handleChange} required className="p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 md:col-span-2" aria-label="Description"/>
                    <button type="submit" className="md:col-span-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-3 px-6 rounded-md hover:from-green-600 hover:to-green-700 transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-50">
                        {editingIndex !== null ? 'Update Forecast' : 'Add Forecast'}
                    </button>
                </form>
                {forecasts.length > 0 && (
                    <div className="mb-8 text-center">
                        <button onClick={() => downloadForecastsAsJson(forecasts)} className="bg-purple-600 text-white font-semibold py-3 px-6 rounded-md hover:bg-purple-700 transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50">
                            Download All Forecasts as JSON
                        </button>
                    </div>
                )}
                <div className="overflow-x-auto">
                    {forecasts.length === 0 ? (
                        <p className="text-center text-gray-500 text-lg py-10 bg-gray-50 rounded-lg shadow-sm">
                            No forecasts added yet. Use the form above to add one!
                        </p>
                    ) : (
                        <table className="min-w-full bg-white rounded-lg shadow-lg border border-gray-200">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">City</th>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">Country</th>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">Date</th>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">Weather</th>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">Description</th>
                                    <th className="py-3 px-4 text-left text-gray-600 font-semibold uppercase text-sm border-b border-gray-200">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {forecasts.map((forecast, index) => (
                                    <tr key={index} className="hover:bg-blue-50 transition-colors duration-150">
                                        <td className="py-3 px-4 border-b border-gray-200">{forecast.city}</td>
                                        <td className="py-3 px-4 border-b border-gray-200">{forecast.country}</td>
                                        <td className="py-3 px-4 border-b border-gray-200">{forecast.date}</td>
                                        <td className="py-3 px-4 border-b border-gray-200">{forecast.weather}</td>
                                        <td className="py-3 px-4 border-b border-gray-200">{forecast.description}</td>
                                        <td className="py-3 px-4 border-b border-gray-200 flex flex-col sm:flex-row gap-2">
                                            <button onClick={() => handleEdit(index)} className="bg-yellow-500 text-white font-medium py-2 px-4 rounded-md hover:bg-yellow-600 transition-colors duration-200 shadow-sm text-sm">
                                                Edit
                                            </button>
                                            <button onClick={() => handleDelete(index)} className="bg-red-500 text-white font-medium py-2 px-4 rounded-md hover:bg-red-600 transition-colors duration-200 shadow-sm text-sm">
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Weather;
