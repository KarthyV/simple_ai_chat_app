import os
from groq import Groq
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

SYSTEM_PROMPT = "You are a helpful assistant that provides concise and accurate answers to user questions."

async def get_chat_response(message: str, history: list[dict]) -> str:
    messages = [{"role": "system", "content": SYSTEM_PROMPT}]

    messages.extend(history)

    messages.append({'role': 'user', 'content': message})

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",  # free model on Groq
        messages=messages,
        max_tokens=1024,
    )
    return response.choices[0].message.content

