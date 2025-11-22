# 📝 CLI Notes App

A **command-line notes application** built with Node.js.
Manage your notes directly from your terminal: **add, remove, list, and read notes**.

---

## ✨ Features

* ✅ Add a note with a **unique title** and body
* ✅ Remove a note by title
* ✅ List all notes with numbered titles
* ✅ Read a specific note by title

---

## 💻 Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/cli-notes-app.git
```

2. Navigate to the project folder:

```bash
cd cli-notes-app
```

3. Install dependencies:

```bash
npm install
```

---

## 🚀 Usage

All commands are run with Node.js:

### Add a note

```bash
node app.js add --title="Shopping List" --body="Buy milk and bread"
```

**Alias version:**

```bash
node app.js add -t "Shopping List" -b "Buy milk and bread"
```

---

### Remove a note

```bash
node app.js remove --title="Shopping List"
```

---

### List all notes

```bash
node app.js list
```

Sample output:

```
Your notes:
------------
1. Shopping List
2. Todo
3. Books to Read
------------
```

---

### Read a note

```bash
node app.js read --title="Shopping List"
```

Sample output:

```
Title: Shopping List
Body: Buy milk and bread
```

---

## ⚠️ Notes

* Each note **must have a unique title**.
* Notes are stored locally in `notes.json`.
* Simple CLI interface, no database required.

---

## 🖊 Author

**Anton Emad**
