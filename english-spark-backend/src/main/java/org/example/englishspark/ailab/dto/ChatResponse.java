package org.example.englishspark.ailab.dto;

import lombok.Data;
import lombok.AllArgsConstructor;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ChatResponse {
 private String text;
 private List<String> corrections;
 private List<String> suggestions;
 private String cefr_level;
}
