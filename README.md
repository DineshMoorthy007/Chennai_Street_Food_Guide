# Chennai Street Food & Local Culture Guide

A context-aware AI tool that understands Chennai's street food culture, local slang, and cultural nuances. Built to demonstrate how custom context files can guide AI behavior for localized applications.

## Features

- **Local Slang Translation**: Automatically converts generic terms to Chennai expressions
- **Location-Aware Recommendations**: Provides food suggestions based on specific Chennai areas
- **Cultural Context**: Includes social habits, eating patterns, and local customs
- **Seasonal Awareness**: Adapts recommendations based on weather and festivals
- **Authentic Local Knowledge**: Prefers local spots over chain establishments

## Quick Start

### Website Version (Recommended)
```bash
# Launch the website
python server.py
# Or on Windows, double-click launch.bat

# Then open http://localhost:8000 in your browser
```

### CLI Version
```bash
# Run the interactive command-line guide
python chennai-guide.py
```

## Example Interactions

```
👤 You: Where can I get good coffee near Marina Beach?
🤖 Chennai Guide: ☕ You mean filter kaapi! Head to Mylapore for the most authentic experience. Strong, aromatic, and served in a steel tumbler - that's how we do it in Chennai!

👤 You: What snacks should I try in Besant Nagar?
🤖 Chennai Guide: 🍴 For Besant Nagar, try some bajji!
✨ Vibe: youth hangout, beachside stalls
💡 Local tip: Try the chili bajji - it's legendary here

👤 You: I need breakfast recommendations
🤖 Chennai Guide: 🌅 Morning tiffin is the way to go! Idli, dosa, vada with sambar and chutney. Find a local tiffin center - they're everywhere and absolutely authentic.
```

## Local Knowledge Base

The guide uses `chennai-context.md` as its knowledge source, containing:

- **Local Slang**: Tea kadai, sundal, bajji, filter kaapi, porotta, tiffin
- **Geographic Hotspots**: Marina Beach, Besant Nagar, Sholinganallur, Mylapore, T. Nagar
- **Cultural Habits**: Evening snack preferences, social aspects of tea kadais
- **Seasonal Foods**: Margazhi prasadam, summer drinks, monsoon comfort food

## Architecture

This project demonstrates a **knowledge-driven architecture** where:

1. **Context Files** (`chennai-context.md`) encode local cultural knowledge
2. **Steering Rules** (`.kiro/steering/`) guide AI behavior and response style
3. **Application Logic** (`chennai-guide.py`) processes queries using cultural context
4. **Response Style** emphasizes authenticity, sensory details, and local preferences

## Cultural Guidelines

- Always use local terminology (kaapi vs coffee, bajji vs fritters)
- Include cultural context and social aspects
- Reference specific Chennai neighborhoods and landmarks
- Adapt to seasonal preferences and festivals
- Prefer authentic local experiences over generic options

## Testing the Guide

Try these sample queries to see the cultural awareness in action:

- "Coffee shop recommendations"
- "Snacks near Marina Beach"
- "What's good for breakfast?"
- "Auto driver suggestions"
- "Seasonal food recommendations"
- "Evening snacks in Sholinganallur"

The guide will respond with authentic Chennai terminology, cultural context, and location-specific recommendations that reflect genuine local knowledge.