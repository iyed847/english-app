package org.example.englishspark.courses.controller;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.courses.model.Course;
import org.example.englishspark.courses.service.CourseService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class CourseController {

 private final CourseService courseService;

 @GetMapping
 public ResponseEntity<List<Course>> getAllCourses() {
  return ResponseEntity.ok(courseService.getAllActiveCourses());
 }

 @GetMapping("/{id}")
 public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
  return ResponseEntity.ok(courseService.getCourseById(id));
 }

 @PostMapping
 public ResponseEntity<Course> createCourse(@RequestBody Course course) {
  return ResponseEntity.ok(courseService.createCourse(course));
 }
}
