# Deepfake Detection System

A web application for detecting deepfake images using TensorFlow Lite.

## Features

- User authentication (login)
- Drag & drop image upload
- AI-powered deepfake detection
- Confidence scoring
- Responsive design

## Setup Instructions

1. Create a new folder for your project
2. Copy all the files into the folder:
   - `index.html` (main dashboard)
   - `login.html` (login page)
   - `styles.css` (styling)
   - `script.js` (JavaScript functionality)
   - Place your `best_mesonet.tflite` model file in a `model/` folder

3. Open `login.html` in a web browser to start the application

## Model Integration Note

The current implementation simulates the model inference. To use your actual TFLite model:

1. Convert your TFLite model to TensorFlow.js format, or
2. Implement a backend API that runs the TFLite model and call it from the frontend

## Browser Compatibility

Works in all modern browsers that support:
- ES6 JavaScript
- HTML5 File API
- CSS Grid and Flexbox

## Security Notes

- This is a demonstration frontend only
- In production, implement proper backend authentication
- Store sensitive data securely
- Validate all user inputs server-side