import pickle
import re
from model import TrigramModel

# 🔥 Load movie lines dataset
with open("archive/movie_lines.txt", "r", encoding="utf-8", errors="ignore") as f:
    lines = f.readlines()

# Extract only dialogue text (last part after +++$+++)
corpus = []

for line in lines:
    parts = line.strip().split(" +++$+++ ")
    if len(parts) >= 5:
        dialogue = parts[-1]
        corpus.append(dialogue)

# Join all lines into one big text
text = " ".join(corpus)

# 🔥 Clean + lowercase
text = text.lower()
text = re.sub(r"[^a-zA-Z\s]", "", text)

print("Training on dataset size:", len(text))

# Train trigram model
model = TrigramModel()
model.train(text)

# Save model
with open("trigram_model.pkl", "wb") as f:
    pickle.dump(model.model, f)

print("✅ Training complete. Model saved.")
