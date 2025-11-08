import os
import struct

def check_model_file(model_path):
    print(f"🔍 Checking model file: {model_path}")
    
    # Check if file exists
    if not os.path.exists(model_path):
        print("❌ Model file does not exist!")
        return False
    
    # Check file size
    file_size = os.path.getsize(model_path)
    print(f"📁 File size: {file_size} bytes")
    
    # Check file header
    with open(model_path, 'rb') as f:
        header = f.read(20)
        print(f"📄 File header (hex): {header.hex()}")
        
        # Check for common model formats
        if header.startswith(b'TFL3'):
            print("✅ This appears to be a valid TFLite model!")
            return True
        elif header.startswith(b'\x08'):
            print("⚠️ This might be a TensorFlow model (not Lite)")
            return False
        elif header.startswith(b'PK'):  # ZIP file
            print("❌ This appears to be a ZIP file, not a TFLite model")
            return False
        else:
            print("❌ Unknown file format - this doesn't look like a TFLite model")
            return False

def try_different_loading(model_path):
    print("\n🔄 Trying to load the model...")
    
    # Method 1: tflite_runtime
    try:
        import tflite_runtime.interpreter as tflite
        interpreter = tflite.Interpreter(model_path=model_path)
        interpreter.allocate_tensors()
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        print("✅ SUCCESS with tflite_runtime!")
        print(f"   Input: {input_details[0]['shape']}")
        print(f"   Output: {output_details[0]['shape']}")
        return True
    except Exception as e:
        print(f"❌ tflite_runtime failed: {e}")
    
    # Method 2: tensorflow
    try:
        import tensorflow as tf
        interpreter = tf.lite.Interpreter(model_path=model_path)
        interpreter.allocate_tensors()
        input_details = interpreter.get_input_details()
        output_details = interpreter.get_output_details()
        print("✅ SUCCESS with TensorFlow!")
        print(f"   Input: {input_details[0]['shape']}")
        print(f"   Output: {output_details[0]['shape']}")
        return True
    except Exception as e:
        print(f"❌ TensorFlow failed: {e}")
    
    return False

if __name__ == "__main__":
    model_path = "model/best_mesonet.tflite"
    print("=" * 50)
    print("🤖 DEEPFAKE MODEL DIAGNOSTIC TOOL")
    print("=" * 50)
    
    if check_model_file(model_path):
        try_different_loading(model_path)
    else:
        print("\n💡 SOLUTION: You need a valid .tflite model file.")
        print("   Please ensure you have the correct model file.")