# Optional model adapter

The static studio is fully usable without API credentials. Local AI enhancement requires running `python serve.py` (not a generic static file server).

Configure an OpenAI-compatible vision chat endpoint that accepts `image_url` data URLs and returns JSON as message content.

```bash
export POP_VISION_URL='https://your-provider.example/v1/chat/completions'
export POP_VISION_MODEL='your-vision-model'
export POP_VISION_KEY='your-key'
# Optional image model for central toy:
export POP_IMAGE_URL='https://your-provider.example/v1/images/generations'
export POP_IMAGE_MODEL='your-image-model'
export POP_IMAGE_KEY='your-key'
python serve.py
```

These are placeholder endpoints rather than a specific provider recommendation. The image endpoint should return `data[0].b64_json` containing PNG bytes. A provider may not support this exact protocol; adapt the request function to its official API. Transparent PNG gives the best effect. The service binds to 127.0.0.1 only. Do not expose it on the public internet without authentication, rate limits, TLS, and a more comprehensive security review.

In Studio, expand AI enhancement, explicitly consent, and click Analyze. The browser sends resized JPEG previews to the local server, which forwards to the configured vision provider. Model JSON is validated, masks normalized and clamped, invalid data ignored. No local uploads are persisted. The optional image provider receives a generated description only. Provider billing and retention policies apply. Real provider operation is not bundled or prepaid; the adapter can be tested against a mock API independently.
