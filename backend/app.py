from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

notes = []

@app.get("/api/notes")
def get_notes():
    return jsonify(notes)


@app.post("/api/notes")
def create_note():
    data = request.get_json()

    note = {
        "id": len(notes) + 1,
        "title": data["title"],
        "content": data["content"]
    }

    notes.append(note)

    return jsonify(note), 201


@app.delete("/api/notes/<int:note_id>")
def delete_note(note_id):
    global notes

    notes = [
        note for note in notes
        if note["id"] != note_id
    ]

    return jsonify({"message": "Note deleted"})


if __name__ == "__main__":
    app.run(debug=True)