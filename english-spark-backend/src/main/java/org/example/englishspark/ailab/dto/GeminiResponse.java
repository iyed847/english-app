package org.example.englishspark.ailab.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
public class GeminiResponse {
 private List<Candidate> candidates;

 @Data
 @NoArgsConstructor
 public static class Candidate {
  private Content content;
  private String finishReason;
 }

 @Data
 @NoArgsConstructor
 public static class Content {
  private List<Part> parts;
  private String role;
 }

 @Data
 @NoArgsConstructor
 public static class Part {
  private String text;
 }
}
