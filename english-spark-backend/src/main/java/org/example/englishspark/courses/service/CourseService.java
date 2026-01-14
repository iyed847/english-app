package org.example.englishspark.courses.service;

import lombok.RequiredArgsConstructor;
import org.example.englishspark.courses.model.Course;
import org.example.englishspark.courses.repository.CourseRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CourseService {

 private final CourseRepository courseRepository;

 public List<Course> getAllActiveCourses() {
  return courseRepository.findByActiveTrue();
 }

 public List<Course> getAllCourses() {
  return courseRepository.findAll();
 }

 public Course getCourseById(Long id) {
  return courseRepository.findById(id)
    .orElseThrow(() -> new RuntimeException("Course not found with id: " + id));
 }

 public Course createCourse(Course course) {
  return courseRepository.save(course);
 }
}
