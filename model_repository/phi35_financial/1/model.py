import json
import numpy as np
import requests
import triton_python_backend_utils as pb_utils


class TritonPythonModel:
    def initialize(self, args):
        self.logger = pb_utils.Logger
        self.model_config = json.loads(args["model_config"])
        self.model_params = self.model_config.get("parameters", {})

        self.ollama_url = self.model_params.get("ollama_url", {}).get(
            "string_value", "http://ollama:11434"
        )
        self.ollama_model = self.model_params.get("ollama_model", {}).get(
            "string_value", "techcorp-phi3-fin:latest"
        )

        self.logger.log_info(f"Ollama backend: {self.ollama_url}")
        self.logger.log_info(f"Ollama model: {self.ollama_model}")

    def execute(self, requests):
        responses = []
        for request in requests:
            input_tensor = pb_utils.get_input_tensor_by_name(request, "text_input")
            prompt = input_tensor.as_numpy()[0].decode("utf-8")
            responses.append(self.generate(prompt))
        return responses

    def generate(self, prompt):
        payload = {
            "model": self.ollama_model,
            "messages": [{"role": "user", "content": prompt}],
            "stream": False,
        }

        try:
            resp = requests.post(
                f"{self.ollama_url}/api/chat",
                json=payload,
                timeout=120,
            )
            resp.raise_for_status()
            text = resp.json().get("message", {}).get("content", "")
        except Exception as e:
            self.logger.log_error(f"Ollama call failed: {e}")
            text = f"[Error] Could not reach Ollama: {e}"

        tensor = pb_utils.Tensor("text_output", np.array([text], dtype=np.object_))
        return pb_utils.InferenceResponse([tensor])

    def finalize(self):
        print("Cleaning up...")
