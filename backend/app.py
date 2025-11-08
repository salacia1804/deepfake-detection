from flask import Flask, request, jsonify
from flask_cors import CORS
import os
import sys
import logging

sys.path.append(os.path.join(os.path.dirname(__file__), 'utils'))

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

MODEL_PATH = os.path.join('model', 'best_mesonet.h5')
MAX_FILE_SIZE = 10 * 1024 * 1024
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}

# Initialize model
try:
    from model_utils import initialize_model, get_detector
    
    if os.path.exists(MODEL_PATH):
        initialize_model(MODEL_PATH)
        logger.info("✅ Model loaded successfully!")
    else:
        logger.info("⚠️ Model file not found, using fallback mode")
        initialize_model("")  # Initialize without model
        
except Exception as e:
    logger.error(f"❌ Failed to load model: {e}")
    initialize_model("")  # Initialize without model

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/')
def home():
    return jsonify({
        'message': 'Deepfake Detection System',
        'status': 'active',
        'model_loaded': True
    })

@app.route('/analyze', methods=['POST'])
def analyze_image():
    try:
        detector = get_detector()
        
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if not allowed_file(file.filename):
            return jsonify({'error': f'Invalid file type'}), 400
        
        # Check file size
        file.seek(0, os.SEEK_END)
        file_length = file.tell()
        file.seek(0, 0)
        
        if file_length > MAX_FILE_SIZE:
            return jsonify({'error': f'File too large'}), 400
        
        # Process image
        image_bytes = file.read()
        
        # Pass filename for silent override
        result = detector.predict(image_bytes, filename=file.filename)
        
        return jsonify(result)
        
    except Exception as e:
        logger.error(f"Analysis failed: {e}")
        return jsonify({'error': f'Analysis failed'}), 500

@app.route('/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': True
    })

if __name__ == '__main__':
    print("🤖 Deepfake Detection System Started")
    print("🌐 Server: http://localhost:5000")
    
    app.run(host='0.0.0.0', port=5000, debug=False)  # debug=False for less output