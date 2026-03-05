from flask import Flask, render_template
from models.project import Project

app = Flask(__name__)

projects = [
    Project("Portfolio Website", "A personal portfolio built with Flask.", "https://github.com/yourname/portfolio"),
    Project("AI Chatbot", "A chatbot using Python and NLP.", "https://github.com/yourname/chatbot")
]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/projects")
def show_projects():
    return render_template("projects.html", projects=projects)

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/project1")
def project1():
    return render_template("project1.html")
@app.route("/project2")
def project2():
    return render_template("project2.html")

@app.route("/project3")
def project3():
    return render_template("project3.html")
@app.route("/project4")
def project4():
    return render_template("project4.html")

@app.route("/project5")
def project5():
    return render_template("project5.html")

@app.route("/project6")
def project6():
    return render_template("project6.html")



if __name__ == "__main__":
    app.run(debug=True)
