package org.example.englishspark.courses.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Table(name = "courses")
@Data
public class Course {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(nullable = false)
 private String title;

 @Column(columnDefinition = "TEXT")
 private String description;

 @Enumerated(EnumType.STRING)
 @Column(nullable = false)
 private CourseLevel level;

 @Column(name = "thumbnail_url")
 private String thumbnailUrl;

 @Column(nullable = false)
 private boolean active = true;

 @Column(name = "created_at")
 private LocalDateTime createdAt = LocalDateTime.now();

 @Column(name = "updated_at")
 private LocalDateTime updatedAt = LocalDateTime.now();

 public enum CourseLevel {
  A1, A2, B1, B2, C1, C2
 }
}
