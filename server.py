from flask import Flask, request, jsonify

app = Flask(__name__)

# In-memory storage for tasks
todos = []
next_id = 1

@app.route('/api/todos', methods=['GET'])
def get_todos():
    """Retrieve all tasks."""
    return jsonify(todos)

@app.route('/api/todos', methods=['POST'])
def create_todo():
    """Add a new task."""
    data = request.get_json()
    if not data or 'task' not in data:
        return jsonify({"error": "Missing 'task' field in request body."}), 400

    task_description = data['task']
    
    # Create new task object
    new_task = {
        "id": next_id,
        "task": task_description
    }
    
    # Store and increment ID
    todos.append(new_task)
    global next_id
    next_id += 1
    
    return jsonify(new_task), 201

if __name__ == '__main__':
    # Run the app, useful for local testing
    app.run(debug=True)