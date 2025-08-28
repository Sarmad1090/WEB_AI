from groq import Groq
import base64
import os

# Function to encode the image
def encode_image(image_path):
    with open(image_path, "rb") as image_file:
        return base64.b64encode(image_file.read()).decode('utf-8')

# Make sure sf.jpg is in the same folder as this script
image_path = "sf.jpg"
base64_image = encode_image(image_path)

# Initialize Groq client with your API key
client = Groq(api_key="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")

# Send the request to the correct working model
chat_completion = client.chat.completions.create(
    messages=[
        {
            "role": "user",
            "content": [
                {"type": "text", "text": "What's in this image?"},
                {
                    "type": "image_url",
                    "image_url": {
                        "url": f"data:image/jpeg;base64,{base64_image}"
                    },
                },
            ],
        }
    ],
    model="meta-llama/llama-4-maverick-17b-128e-instruct"
)

# Print the AI response
print(chat_completion.choices[0].message.content)
