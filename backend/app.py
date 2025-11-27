from flask import Flask
app = Flask(__name__)

@app.route('/ping')
def ping():
    return {"status": "Backend Running"}

if __name__ == '__main__':
    app.run(port=5000)
