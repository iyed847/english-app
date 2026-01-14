package org.example.englishspark.games.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.Data;

@Data
public class GuessRequest {

    @NotBlank(message = "Letter is required")
    @Pattern(regexp = "^[A-Za-z]$", message = "Letter must be a single character")
    private String letter;
}