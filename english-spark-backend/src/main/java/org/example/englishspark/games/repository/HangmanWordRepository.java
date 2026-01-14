package org.example.englishspark.games.repository;

import org.example.englishspark.games.model.HangmanWord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface HangmanWordRepository extends JpaRepository<HangmanWord, Long> {

    List<HangmanWord> findByDifficulty(HangmanWord.Difficulty difficulty);

    List<HangmanWord> findByCategory(String category);

    boolean existsByWord(String word);
}