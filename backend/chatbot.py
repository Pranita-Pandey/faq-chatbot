import json

from preprocessing import preprocess_text
from similarity import get_best_match


class FAQChatbot:

    def __init__(self):
        with open("data/faq.json", "r", encoding="utf-8") as file:
            self.faqs = json.load(file)

        self.questions = [
            preprocess_text(item["question"])
            for item in self.faqs
        ]

    def get_response(self, user_question):

        processed = preprocess_text(user_question)

        index, score = get_best_match(processed, self.questions)

        if score < 0.25:
            return {
                "answer": "Sorry, I couldn't understand your question.",
                "confidence": round(float(score), 2)
            }

        return {
            "answer": self.faqs[index]["answer"],
            "confidence": round(float(score), 2)
        }


chatbot = FAQChatbot()