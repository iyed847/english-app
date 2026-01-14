package org.example.englishspark.ailab;

import org.example.englishspark.ailab.dto.ChatRequest;
import org.example.englishspark.ailab.dto.ChatResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Service
public class AILabService {

 @org.springframework.beans.factory.annotation.Value("${gemini.api.key}")
 private String apiKey;

 private final Map<String, ChatResponse> responseCache = new ConcurrentHashMap<>();

 // User requested gemini-1.5-flash. Using v1beta endpoint.
 private static final String GEMINI_URL_TEMPLATE = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=%s";

 public ChatResponse processMessage(ChatRequest request) {
  // Exponential Backoff Configuration
  int maxRetries = 3;
  long retryDelay = 2000; // Start with 2 seconds

  String userMessage = request.getMessage();
  String cacheKey = userMessage.trim().toLowerCase();

  // Check cache first
  if (responseCache.containsKey(cacheKey)) {
   System.out.println("Cache Hit for: " + cacheKey);
   return responseCache.get(cacheKey);
  }

  for (int attempt = 0; attempt <= maxRetries; attempt++) {
   try {
    org.springframework.web.client.RestTemplate restTemplate = new org.springframework.web.client.RestTemplate();

    org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
    headers.setContentType(org.springframework.http.MediaType.APPLICATION_JSON);

    // System prompt
    String systemContent = "You are an English Tutor AI. Help the user learn English. " +
      "Analyze their message and respond in JSON format with the following fields: " +
      "text (your response), corrections (list of strings for grammar/vocab errors), " +
      "suggestions (list of strings for better phrasing), cefr_level (estimated A1-C2 level). " +
      "Ensure the JSON is valid. Do not use Markdown formatting for the JSON.";

    String fullMessage = systemContent + "\n\nUser Message: " + userMessage;

    org.example.englishspark.ailab.dto.GeminiRequest.Part part = new org.example.englishspark.ailab.dto.GeminiRequest.Part(
      fullMessage);
    org.example.englishspark.ailab.dto.GeminiRequest.Content content = new org.example.englishspark.ailab.dto.GeminiRequest.Content(
      "user", java.util.Collections.singletonList(part));

    org.example.englishspark.ailab.dto.GeminiRequest geminiRequest = new org.example.englishspark.ailab.dto.GeminiRequest(
      java.util.Collections.singletonList(content));

    org.springframework.http.HttpEntity<org.example.englishspark.ailab.dto.GeminiRequest> entity = new org.springframework.http.HttpEntity<>(
      geminiRequest, headers);

    String finalUrl = String.format(GEMINI_URL_TEMPLATE, apiKey.trim());

    org.springframework.http.ResponseEntity<org.example.englishspark.ailab.dto.GeminiResponse> response = restTemplate
      .postForEntity(finalUrl, entity, org.example.englishspark.ailab.dto.GeminiResponse.class);

    if (response.getBody() != null && response.getBody().getCandidates() != null
      && !response.getBody().getCandidates().isEmpty()) {
     String contentText = response.getBody().getCandidates().get(0).getContent().getParts().get(0)
       .getText();

     // Parse the JSON content from Gemini
     com.fasterxml.jackson.databind.ObjectMapper mapper = new com.fasterxml.jackson.databind.ObjectMapper();

     // Clean up potential markdown code blocks
     if (contentText.contains("```json")) {
      contentText = contentText.substring(contentText.indexOf("```json") + 7);
      if (contentText.contains("```")) {
       contentText = contentText.substring(0, contentText.lastIndexOf("```"));
      }
     } else if (contentText.contains("```")) {
      contentText = contentText.substring(contentText.indexOf("```") + 3);
      if (contentText.contains("```")) {
       contentText = contentText.substring(0, contentText.lastIndexOf("```"));
      }
     }

     contentText = contentText.trim();

     ChatResponse chatResponse = mapper.readValue(contentText, ChatResponse.class);
     responseCache.put(cacheKey, chatResponse);
     return chatResponse;
    }
    // Break if success but empty body (shouldn't happen often)
    break;

   } catch (HttpClientErrorException.TooManyRequests e) {
    System.err.println("Rate limit hit (429). Attempt " + (attempt + 1) + " of " + maxRetries);
    if (attempt < maxRetries) {
     try {
      System.out.println("Retrying in " + retryDelay + "ms...");
      Thread.sleep(retryDelay);
      retryDelay *= 2; // Exponential backoff: 2s -> 4s -> 8s
     } catch (InterruptedException ie) {
      Thread.currentThread().interrupt();
      break;
     }
    } else {
     System.err.println("Max retries reached for 429.");
    }
   } catch (Exception e) {
    System.err.println("Gemini API Failed: " + e.getMessage());
    // Non-retryable error
    break;
   }
  }

  // Fallback when API fails after retries
  return getFallbackResponse(request.getMessage());
 }

 private ChatResponse getFallbackResponse(String message) {
  String lowerMsg = message.toLowerCase();
  String responseText;
  List<String> corrections = new ArrayList<>();
  List<String> suggestions = new ArrayList<>();
  String cefrLevel = "A1";

  // 1. Keyword / Topic Detection
  if (lowerMsg.contains("hi") || lowerMsg.contains("hello") || lowerMsg.contains("hey")) {
   responseText = "Hello! I am your English Tutor (Offline Mode). My OpenAI connection is down, but we can still practice!";
  } else if (lowerMsg.contains("how are you")) {
   responseText = "I'm just a computer program, but I'm ready to help you! How are you?";
  } else if (lowerMsg.contains("name") && lowerMsg.contains("your")) {
   responseText = "I am the English Spark AI (Offline Edition).";
  } else if (lowerMsg.contains("learn") || lowerMsg.contains("study") || lowerMsg.contains("practice")) {
   responseText = "Great! The best way to learn is to practice writing sentences. Tell me about your day.";
  } else if (lowerMsg.contains("family") || lowerMsg.contains("brother") || lowerMsg.contains("sister")
    || lowerMsg.contains("mother") || lowerMsg.contains("father")) {
   responseText = "Family is important! Do you have a large family?";
   cefrLevel = "A2";
  } else if (lowerMsg.contains("hobby") || lowerMsg.contains("liek") || lowerMsg.contains("love")
    || lowerMsg.contains("play")) {
   responseText = "That sounds fun! My hobby is processing data. What else do you like to do?";
   cefrLevel = "A2";
  } else if (lowerMsg.contains("weather") || lowerMsg.contains("rain") || lowerMsg.contains("sun")) {
   responseText = "I cannot see the sky, but I hope the weather is nice where you are!";
  } else if (lowerMsg.contains("yes") || lowerMsg.contains("yeah")) {
   responseText = "Great! Tell me more.";
  } else if (lowerMsg.contains("no") || lowerMsg.contains("nope")) {
   responseText = "Oh, I see. Why not?";
  } else {
   responseText = "I see! That's interesting. Try using words like 'family', 'hobbies', or 'weather' so I can understand better in Offline Mode.";
   cefrLevel = "A2";
  }

  // 2. Simple Grammar Heuristics
  if (lowerMsg.contains("i am go ")) {
   corrections.add("Incorrect: 'I am go'.");
   suggestions.add("Correct: 'I am going' (Present Continuous) or 'I go' (Present Simple).");
  }

  if (lowerMsg.contains(" he have ") || lowerMsg.contains(" she have ") || lowerMsg.contains(" it have ")) {
   corrections.add("Grammar: With he/she/it, use 'has'.");
   suggestions.add("Example: 'He has a book.'");
  }

  if (lowerMsg.contains("good in")) {
   suggestions.add("Tip: Usually we say 'good at' something (e.g., 'good at math'), not 'good in'.");
  }

  return new ChatResponse(responseText, corrections, suggestions, cefrLevel);
 }
}
