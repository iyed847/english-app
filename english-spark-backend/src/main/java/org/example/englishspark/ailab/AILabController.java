package org.example.englishspark.ailab;

import org.example.englishspark.ailab.dto.ChatRequest;
import org.example.englishspark.ailab.dto.ChatResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = "true")
public class AILabController {

 private final AILabService aiLabService;

 @Autowired
 public AILabController(AILabService aiLabService) {
  this.aiLabService = aiLabService;
 }

 @PostMapping("/chat")
 public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
  if (request.getMessage() == null || request.getMessage().trim().isEmpty()) {
   return ResponseEntity.badRequest().build();
  }
  ChatResponse response = aiLabService.processMessage(request);
  return ResponseEntity.ok(response);
 }
}
