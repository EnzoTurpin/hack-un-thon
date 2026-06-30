#!/bin/bash
# Run once to pull the base model and create the custom Ollama model.
# Usage: docker compose exec ollama bash /setup_ollama.sh

set -e

echo "Pulling phi3.5 base model..."
ollama pull phi3.5

echo "Creating techcorp-phi3-fin model from Modelfile..."
ollama create techcorp-phi3-fin -f /ollama_server/Modelfile

echo "Done. Available models:"
ollama list
