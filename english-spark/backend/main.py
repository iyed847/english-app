
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from pydantic import BaseModel
import spacy
from cefrpy import CEFRAnalyzer
from enum import IntEnum
import uvicorn

class CEFRLevel(IntEnum):
    A1 = 1
    A2 = 2
    B1 = 3
    B2 = 4
    C1 = 5
    C2 = 6

# Load the spaCy model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading language model for the spaCy tokenization library (en_core_web_sm)...")
    from spacy.cli import download
    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

cefr_analyzer = CEFRAnalyzer()

class TextAnalysisRequest(BaseModel):
    text: str

class ChatRequest(BaseModel):
    message: str
    history: list = []

@app.post("/api/analyze")
def analyze_text(request: TextAnalysisRequest):
    doc = nlp(request.text)

    output_tokens = []
    total_level = 0
    level_count = 0

    cefr_to_int = {
        "A1": 1, "A2": 2, "B1": 3, "B2": 4, "C1": 5, "C2": 6
    }

    for token in doc:
        level_float = None
        cefr = None
        is_skipped = token.is_stop or token.is_punct or token.is_space

        if not is_skipped and token.text.strip():
            try:
                level_float = cefr_analyzer.get_word_pos_level_float(token.text, token.tag_)
                if level_float is not None:
                    cefr = CEFRLevel(round(level_float)).name
                print(f"DEBUG: Word: {token.text}, POS: {token.pos_}, Level: {level_float}, CEFR: {cefr}")
            except Exception as e:
                print(f"DEBUG: Error processing word {token.text}: {e}")
                # Handle cases where cefr_analyzer might not find a level
                pass

        if level_float is not None and not is_skipped:
            total_level += level_float
            level_count += 1

        output_tokens.append({
            'word': token.text,
            'pos': token.pos_,
            'is_skipped': is_skipped,
            'level': float(level_float) if level_float is not None else None,
            'cefr': cefr,
            'start': token.idx,
            'end': token.idx + len(token.text),
        })

    overall = None
    if level_count > 0:
        average = total_level / level_count
        overall = {
            'average_float': average,
            'average_cefr': CEFRLevel(round(average)).name,
            'levels_counted': level_count
        }

    return {
        'overall': overall
    }

@app.post("/api/chat")
def chat(request: ChatRequest):
    user_message = request.message
    doc = nlp(user_message)
    
    # Analyze CEFR level
    level_float = None
    cefr_level = "A1"
    
    try:
        # Simple CEFR analysis of the sentence
        total_level = 0
        count = 0
        for token in doc:
            if not token.is_stop and not token.is_punct:
                l = cefr_analyzer.get_word_pos_level_float(token.text, token.tag_)
                if l:
                    total_level += l
                    count += 1
        
        if count > 0:
            avg = total_level / count
            cefr_level = CEFRLevel(round(avg)).name
    except:
        pass

    # Generate Response (Rule-based)
    response_text = ""
    corrections = []
    suggestions = []

    lower_msg = user_message.lower()

    if any(greeting in lower_msg for greeting in ["hi", "hello", "hey", "greetings"]):
        response_text = "Hello! I am your AI English Tutor. How can I help you today?"
    elif "how are you" in lower_msg:
        response_text = "I'm doing well, thank you! Ready to help you learn English."
    elif "name" in lower_msg and "your" in lower_msg:
        response_text = "I am the English Spark AI Tutor."
    else:
        response_text = f"That's interesting! You used vocabulary around the {cefr_level} level. Tell me more."

    # Simple Grammar Check (Subject-Verb Agreement heuristic using SpaCy)
    for token in doc:
        if token.dep_ == "nsubj" and token.head.pos_ == "VERB":
            if token.tag_ == "PRP" and token.text.lower() in ["he", "she", "it"] and token.head.tag_ == "VBP":
                 corrections.append(f"Check the verb form with '{token.text}'. Usually we add 's' (e.g., he goes).")
    
    # Specific common error check
    if "i am go" in lower_msg:
         corrections.append("Instead of 'I am go', say 'I am going' or 'I go'.")

    return {
        "text": response_text,
        "corrections": corrections,
        "suggestions": suggestions,
        "cefr_level": cefr_level
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
