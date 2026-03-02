import numpy as np
import tensorflow as tf
import re
import pickle
from tensorflow.keras.preprocessing.text import Tokenizer
from tensorflow.keras.preprocessing.sequence import pad_sequences
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Embedding, LSTM, Dense

# ==============================
# 1️⃣ LOAD DATASET
# ==============================

print("Loading dataset...")

with open("archive/movie_lines.txt", "r", encoding="utf-8", errors="ignore") as f:
    lines = f.readlines()

print("Total lines loaded:", len(lines))

# ⚠️ Reduce dataset size for laptop safety
lines = lines[:10000]

# ==============================
# 2️⃣ CLEAN TEXT
# ==============================

def clean_text(text):
    text = text.lower()
    text = re.sub(r"[^a-z\s]", "", text)
    return text

corpus = [clean_text(line) for line in lines if len(line.strip()) > 0]

# ==============================
# 3️⃣ TOKENIZER
# ==============================

tokenizer = Tokenizer(oov_token="<OOV>")
tokenizer.fit_on_texts(corpus)

total_words = len(tokenizer.word_index) + 1
print("Total vocabulary size:", total_words)

# ==============================
# 4️⃣ CREATE SEQUENCES
# ==============================

input_sequences = []

for line in corpus:
    token_list = tokenizer.texts_to_sequences([line])[0]

    for i in range(1, len(token_list)):
        n_gram_sequence = token_list[:i+1]
        input_sequences.append(n_gram_sequence)

print("Total sequences created:", len(input_sequences))

# ==============================
# 5️⃣ PAD SEQUENCES
# ==============================

max_seq_len = max([len(seq) for seq in input_sequences])
print("Max sequence length:", max_seq_len)

input_sequences = pad_sequences(input_sequences, maxlen=max_seq_len, padding='pre')

input_sequences = np.array(input_sequences)

# ==============================
# 6️⃣ SPLIT INPUT (X) & LABEL (y)
# ==============================

X = input_sequences[:, :-1]
y = input_sequences[:, -1]   # ❗ NO one-hot encoding

print("Training shape:", X.shape)

# ==============================
# 7️⃣ BUILD LSTM MODEL
# ==============================

print("Building model...")

model = Sequential()
model.add(Embedding(total_words, 100))
model.add(LSTM(150))
model.add(Dense(total_words, activation='softmax'))

model.compile(
    loss='sparse_categorical_crossentropy',
    optimizer='adam',
    metrics=['accuracy']
)

model.summary()

# ==============================
# 8️⃣ TRAIN MODEL
# ==============================

print("Starting training...")

model.fit(X, y, epochs=5, batch_size=128)

# ==============================
# 9️⃣ SAVE MODEL & TOKENIZER
# ==============================

model.save("lstm_model.h5")

with open("tokenizer.pkl", "wb") as f:
    pickle.dump(tokenizer, f)

print("✅ Training completed and model saved!")
