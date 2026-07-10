from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


def get_best_match(user_question, questions):

    vectorizer = TfidfVectorizer()

    vectors = vectorizer.fit_transform([user_question] + questions)

    similarity_scores = cosine_similarity(vectors[0:1], vectors[1:]).flatten()

    best_index = similarity_scores.argmax()

    best_score = similarity_scores[best_index]

    return best_index, best_score