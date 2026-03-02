import re
from collections import defaultdict, Counter

class TrigramModel:
    def __init__(self):
        self.model = defaultdict(Counter)

    def preprocess(self, text):
        text = text.lower()
        text = re.sub(r'[^a-z\s]', '', text)
        return text.split()

    def train(self, text):
        words = self.preprocess(text)

        for i in range(len(words) - 2):
            w1, w2, w3 = words[i], words[i+1], words[i+2]
            self.model[(w1, w2)][w3] += 1

    def predict(self, w1, w2, top_k=10):
        predictions = self.model.get((w1, w2))

        if not predictions:
            return []

        # Sort by frequency
        sorted_words = [word for word, _ in predictions.most_common(top_k)]

        # 🔥 Remove boring common words
        stopwords = {
            "a", "the", "is", "to", "of", "and",
            "not", "in", "on", "for", "it",
            "that", "this", "with", "as",
            "i", "you", "he", "she", "they"
        }

        filtered = [word for word in sorted_words if word not in stopwords]

        return filtered[:5]
