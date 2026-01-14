package org.example.englishspark.games.repository;

import org.example.englishspark.games.model.CrosswordPuzzle;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CrosswordPuzzleRepository extends JpaRepository<CrosswordPuzzle, Long> {
 List<CrosswordPuzzle> findByDifficulty(CrosswordPuzzle.Difficulty difficulty);
}
