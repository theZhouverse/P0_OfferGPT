from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/')
def hello():
    return jsonify({'message': 'Flask server is running!', 'status': 'success'})

@app.route('/api/test')
def api_test():
    return jsonify({'test': 'API is working'})

if __name__ == '__main__':
    print('Starting Flask server...')
    app.run(debug=True, host='0.0.0.0', port=5000)
