import sys
import spacy
import json

nlp = spacy.load("en_core_web_sm")

skills_db = [
    "python",
    "machine learning",
    "deep learning",
    "data science",
    "sql",
    "javascript",
    "html",
    "css",
    "react",
    "node",
    "tensorflow",
    "pandas",
    "numpy"
]

text = sys.argv[1].lower()

doc = nlp(text)

found_skills = []

for skill in skills_db:
    if skill in text:
        found_skills.append(skill)

# return JSON instead of python list
print(json.dumps(found_skills))